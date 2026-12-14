---
title: 3rd-party Cookie가 막힌 SSO, DPoP로 토큰을 클라이언트에 묶기
description: 브라우저의 3rd-party Cookie 차단으로 SSO가 깨졌을 때 DPoP를 검토한 이유와, 실제 운영에서 만난 PC 시간 오차 문제까지 정리한다.
---

# 3rd-party Cookie가 막힌 SSO, DPoP로 토큰을 클라이언트에 묶기

BO/FO 전용 SSO가 3rd-party Cookie에 의존하고 있었다. 브라우저가 3rd-party Cookie를 차단하기 시작하면서 로그인이 되지 않는 사용자가 생겼고, 그렇다고 사용자에게 브라우저 설정을 바꾸라고 요구할 수는 없었다.

그래서 쿠키에 기대지 않는 인증 방식을 검토하게 됐다. 그 과정에서 살펴본 것이 OAuth 2.0/OIDC와 DPoP(Demonstrating Proof-of-Possession, RFC 9449)다.

이 글은 DPoP를 왜 검토했는지, 어떤 원리로 동작하는지, 그리고 실제로 적용하면서 만난 “사용자 PC 시간이 과거로 설정된 경우”의 문제까지 정리한 기록이다.

## Bearer 토큰만으로는 부족했던 이유

일반적인 Bearer 토큰은 이름 그대로 “토큰을 들고 있는 사람”을 믿는다. 토큰 문자열만 제시하면 서버는 그 사람이 원래 토큰을 발급받은 클라이언트인지 따로 확인하지 않는다.

그래서 토큰이 로그, 프록시, XSS 등을 통해 한 번 노출되면 만료 전까지 다른 곳에서 재사용될 수 있다. 토큰을 짧게 발급하고 Refresh Token을 회전시키는 방법도 있지만, 탈취된 토큰 자체를 원래 클라이언트에만 묶어주지는 못한다.

mTLS(RFC 8705)도 토큰을 클라이언트 인증서에 묶는 방법이다. 다만 브라우저 JavaScript가 운영체제와 TLS 스택의 인증서를 직접 제어하기 어렵고, API Gateway나 WAF에서 TLS가 종료되는 환경에서는 인증서 정보를 뒤쪽 서버까지 전달하는 구성도 필요하다. 수많은 사용자 단말에 인증서를 발급하고 관리하는 비용까지 생각하면 브라우저 기반 서비스에는 부담이 컸다.

DPoP는 이 문제를 전송 계층이 아니라 HTTP 헤더, 즉 애플리케이션 계층에서 해결한다.

## DPoP는 토큰과 개인키를 함께 확인한다

![Bearer 토큰과 DPoP 토큰의 차이](./img/dpop-token-binding.svg)

DPoP에서 클라이언트는 비대칭 키 쌍을 직접 생성한다. 개인키는 클라이언트 안에 보관하고, 인가 서버는 토큰을 발급할 때 공개키의 지문인 `jkt`를 토큰의 `cnf.jkt` 클레임에 넣는다.

이후 클라이언트는 API를 호출할 때마다 개인키로 서명한 짧은 JWT인 DPoP Proof를 `DPoP` 헤더에 함께 보낸다. 서버는 다음을 확인한다.

1. Proof의 서명이 헤더에 포함된 공개키로 검증되는가
2. 그 공개키의 지문이 액세스 토큰의 `cnf.jkt`와 같은가
3. Proof가 지금 요청의 HTTP 메서드와 URI를 위해 만들어졌는가
4. Proof가 제시된 액세스 토큰과 연결되어 있는가
5. Proof가 너무 오래됐거나 이미 사용된 것은 아닌가

공격자가 액세스 토큰 문자열만 훔쳐도 개인키가 없으면 새 Proof를 만들 수 없다. 반대로 Proof 하나를 훔쳐도 특정 메서드와 URI, 짧은 시간에만 유효하므로 다른 요청에 그대로 재사용하기 어렵다.

흐름을 단순화하면 다음과 같다.

```text
클라이언트                         인가 서버 / API 서버
    |                                      |
    |  키 쌍 생성                           |
    |  토큰 요청 + DPoP Proof               |
    | -----------------------------------> |
    |                                      | 공개키 지문(jkt)을
    |                                      | 토큰의 cnf.jkt에 기록
    |  DPoP-bound Access Token              |
    | <----------------------------------- |
    |                                      |
    |  Authorization: DPoP <token>         |
    |  DPoP: <개인키로 서명한 Proof>         |
    | -----------------------------------> |
    |                                      | 서명, jkt, htm, htu,
    |                                      | ath, 시간, 재사용 여부 검증
```

## 먼저 알아둘 용어

| 용어 | 의미 |
| --- | --- |
| DPoP Proof | 매 요청마다 개인키로 서명해 보내는 짧은 JWT. 헤더의 `typ`은 `dpop+jwt`다. |
| `jkt` | 공개키 JWK의 SHA-256 Thumbprint. 토큰의 `cnf.jkt`에 저장된다. |
| `ath` | 액세스 토큰 문자열의 SHA-256 해시. Proof와 토큰이 서로 짝인지 확인한다. |
| `htm` | Proof가 허용하는 HTTP 메서드 |
| `htu` | Proof가 허용하는 대상 URI. 쿼리와 프래그먼트는 제외한다. |
| `iat` | Proof를 발급한 시각 |
| `jti` | Proof마다 달라지는 고유 ID. 재사용 탐지에 사용한다. |
| `DPoP-Nonce` | 서버가 발급하는 챌린지 값. 재생 공격과 시간 오차 대응에 활용할 수 있다. |

## 클라이언트에서 키와 Proof 만들기

브라우저에서는 Web Crypto API로 ECDSA P-256 키 쌍을 만들 수 있다. 중요한 점은 개인키를 추출할 수 없도록 `extractable: false`로 생성하는 것이다. 이렇게 하면 JavaScript 코드가 개인키 원본을 읽어 외부로 보낼 수 없고, Web Crypto API를 통해서만 서명할 수 있다.

```ts
export async function createDPoPKeys() {
  const keyPair = await crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign', 'verify'],
  )

  const publicKeyJwk = await crypto.subtle.exportKey('jwk', keyPair.publicKey)
  delete publicKeyJwk.key_ops
  delete publicKeyJwk.ext

  return {
    privateKey: keyPair.privateKey,
    publicKeyJwk,
  }
}
```

Proof에는 요청 메서드와 URI, 발급 시각, 고유 ID를 넣는다. 보호된 API를 호출할 때는 액세스 토큰의 해시인 `ath`도 포함한다.

```ts
const base64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')

export async function createDPoPProof({
  keys,
  method,
  url,
  accessToken,
  nonce,
  now = Date.now(),
}: {
  keys: { privateKey: CryptoKey; publicKeyJwk: JsonWebKey }
  method: string
  url: string
  accessToken?: string
  nonce?: string
  now?: number
}) {
  const target = new URL(url)
  const header = {
    typ: 'dpop+jwt',
    alg: 'ES256',
    jwk: keys.publicKeyJwk,
  }
  const payload: Record<string, unknown> = {
    jti: crypto.randomUUID(),
    htm: method.toUpperCase(),
    htu: `${target.origin}${target.pathname}`,
    iat: Math.floor(now / 1000),
  }

  if (accessToken) {
    const digest = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(accessToken),
    )
    payload.ath = base64Url(new Uint8Array(digest))
  }
  if (nonce) payload.nonce = nonce

  const encoder = new TextEncoder()
  const signingInput = [
    base64Url(encoder.encode(JSON.stringify(header))),
    base64Url(encoder.encode(JSON.stringify(payload))),
  ].join('.')

  const signature = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    keys.privateKey,
    encoder.encode(signingInput),
  )

  return `${signingInput}.${base64Url(new Uint8Array(signature))}`
}
```

키를 잃어버리면 기존 토큰도 사용할 수 없으므로, 키 보관 기간과 재인증 흐름도 함께 정해야 한다.

## 서버는 서명만 확인하면 안 된다

서버 검증에서 서명이 맞는 것은 시작일 뿐이다. 최소한 다음 항목을 모두 확인해야 한다.

- 헤더의 `typ`이 `dpop+jwt`이고 허용한 알고리즘인지
- 헤더의 공개키로 서명이 검증되는지
- 공개키 지문이 토큰의 `cnf.jkt`와 같은지
- `htm`과 `htu`가 실제 요청과 같은지
- `ath`가 제시된 액세스 토큰의 해시와 같은지
- `iat`가 허용한 시간 범위 안에 있는지
- 같은 `jti`가 이미 사용되지 않았는지
- 서버가 Nonce를 요구했다면 `nonce`가 최신 값과 같은지

특히 `jti` 재사용 여부를 확인하지 않으면 유효 시간 안에 같은 Proof를 다시 보내는 재생 공격을 막기 어렵다. 반대로 시간 범위를 너무 좁게 잡으면 정상 사용자의 PC 시간 오차만으로 인증이 실패한다. 실제로 이 문제가 발생했다.

## 실제 이슈: 사용자 PC 시간이 과거였다

DPoP Proof의 `iat`에는 클라이언트에서 구한 `Date.now()`를 사용하고 있었다. 그런데 일부 사용자 PC의 시간이 실제 시간보다 과거로 설정되어 있었다.

문제는 두 곳에서 발생했다.

1. 서버와 시간 차이가 커서 DPoP Proof 검증에 실패하고 토큰 발급 요청이 `401`을 반환했다.
2. 토큰의 신선도를 판단하는 `isFresh`도 클라이언트 시간을 사용해, 정상 토큰을 만료된 것으로 판단했다.

브라우저의 `Date.now()`는 사용자가 바꾼 시스템 시간을 그대로 따른다. 인증처럼 서버 시간과 비교하는 값에 클라이언트 시간을 절대적인 기준으로 사용하면 안 된다는 것을 다시 확인한 사례였다.

### 해결: 서버 시간을 기준으로 보정하고 한 번만 재시도

![PC 시간 오차를 서버 시간으로 보정해 재시도하는 흐름](./img/dpop-clock-retry.svg)

백엔드 응답의 `Date` 헤더를 프런트엔드에서 읽을 수 있도록 `Access-Control-Expose-Headers`에 `Date`를 추가했다.

```http
Access-Control-Expose-Headers: Date
```

프런트엔드는 인증 요청이 시간 문제로 실패하면 응답의 `Date`를 기준으로 클라이언트 시간과의 차이를 계산하고, 보정된 시간으로 DPoP Proof를 다시 만들어 한 번만 재시도한다.

```ts
let serverTimeOffset = 0

export const serverNow = () => Date.now() + serverTimeOffset

export function syncServerTime(response: Response) {
  const serverDate = response.headers.get('Date')
  if (!serverDate) return false

  const serverTime = Date.parse(serverDate)
  if (Number.isNaN(serverTime)) return false

  serverTimeOffset = serverTime - Date.now()
  return true
}
```

토큰 유효성 판단도 클라이언트의 현재 시간이 아니라 토큰 발급 시 전달받은 서버 시간을 기준으로 바꿨다. 이렇게 하면 PC 시간이 과거로 설정되어 있어도 DPoP Proof의 `iat`와 토큰 만료 판단이 서버 시간에 맞춰진다.

여기서 중요한 제한도 있다.

- 재시도는 무한히 하지 않고 **1회만** 수행한다.
- 모든 `401`을 시간 문제로 단정하지 않는다.
- 서버 시간과의 차이는 한 번 구한 뒤에도 네트워크 지연만큼 오차가 생길 수 있다.
- 가능하다면 서버가 `DPoP-Nonce`를 발급해 시간 오차와 재생 공격을 함께 다루는 방식도 검토할 수 있다.

## DPoP를 도입할 때 확인할 것

DPoP는 XSS 자체를 막아주지는 않는다. 공격자가 페이지 안에서 코드를 실행할 수 있으면 개인키를 꺼내지 못해도 브라우저의 키로 서명을 요청할 수 있으므로, XSS 방어는 여전히 필요하다.

도입 전에는 다음 질문에 답할 수 있어야 한다.

- 개인키를 어디에, 얼마나 오래 보관할 것인가?
- 탭, 브라우저, 기기가 바뀌면 재인증을 요구할 것인가?
- 인가 서버와 모든 리소스 서버가 `cnf.jkt` 검증을 일관되게 수행하는가?
- Proof의 허용 시간 범위와 `jti` 보관 기간은 얼마인가?
- Nonce를 사용할 것인가, 사용한다면 갱신 주기는 어떻게 할 것인가?
- PC 시간 오차, 네트워크 지연, 서버 간 시간 차이를 어떻게 처리할 것인가?
- 키 분실, 로그아웃, 계정 전환 시 토큰과 키를 어떻게 폐기할 것인가?

## 정리

3rd-party Cookie 차단은 단순히 쿠키 옵션을 바꾸는 문제가 아니었다. 브라우저 환경이 바뀌면서 기존 SSO가 기대던 전제가 사라진 것이다.

DPoP는 액세스 토큰을 특정 클라이언트의 개인키에 묶어, 토큰 문자열만으로는 사용할 수 없게 만든다. 브라우저에서 mTLS보다 적용하기 쉽고, Bearer 토큰보다 탈취 이후의 재사용을 강하게 제한할 수 있다.

다만 실제 운영에서는 암호 알고리즘보다 시간 오차, 키 보관, 재인증, 재생 공격 같은 경계 조건이 더 중요했다. 특히 클라이언트 시간은 언제든 틀릴 수 있다. 인증의 기준 시간은 서버에 두고, 클라이언트는 그 차이를 보정해서 사용해야 한다.

## 참고 자료

- [RFC 9449: OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://www.rfc-editor.org/rfc/rfc9449)
- [RFC 7638: JSON Web Key (JWK) Thumbprint](https://www.rfc-editor.org/rfc/rfc7638)
- [RFC 6750: The OAuth 2.0 Authorization Framework: Bearer Token Usage](https://www.rfc-editor.org/rfc/rfc6750)
- [RFC 8705: OAuth 2.0 Mutual-TLS Client Authentication and Certificate-Bound Access Tokens](https://www.rfc-editor.org/rfc/rfc8705)
