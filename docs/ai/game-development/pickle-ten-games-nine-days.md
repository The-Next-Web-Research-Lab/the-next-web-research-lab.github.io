---
title: 피클로 9일 동안 게임 10종 만들어본 기록
description: 2026년 12월 12일부터 20일까지 피클로 만들어본 게임 10종을 만든 순서대로 정리한다. 벨트스크롤 액션부터 웹 RTS, 생활 시뮬레이션, 박자 액션까지 유형별로 무엇이 달랐는지 살펴본다.
---

# 피클로 9일 동안 게임 10종 만들어본 기록

2026년 12월 12일부터 20일까지, 피클(Pickle)로 게임 10종을 만들어봤다. 이 글은 그중 잘된 것만 골라 소개하는 글이 아니라, **어떤 유형을 어떤 순서로 시도했는지**를 한곳에 남기는 기록이다.

> 단순히 AI에게 지시하는 게 아니라, 무엇을 만들지 알고 구체적으로 지시할 때 품질이 달라진다는 것을 느꼈다.

이 글의 게임들은 비공식 개인 실험이다. 기존 작품을 모티브로 한 경우에도 원작과는 무관하며, 판매하거나 배포하지 않는다.

아래 순서는 게임을 만든 순서다. 각 게임마다 실제 플레이 영상을 압축해 무음 자동재생 반복으로 넣었다.

| 순서 | 게임 | 유형 |
| --- | --- | --- |
| 1 | 픽셀 파이터 | 벨트스크롤 액션 |
| 2 | 램프워커: 버던스의 등불 | 메트로배니아형 액션 |
| 3 | 메타몽의 포코피아 | 몬스터 마을 꾸미기 |
| 4 | 섀도우 스윙어 | 흑백 누아르 액션 |
| 5 | 작은 세계 여행 | 탑다운 탐험 |
| 6 | 농장 마을 | 농장 자동화 |
| 7 | 웹 RTS | 실시간 전략 |
| 8 | 빛의 실타래 | 단순 조작 힐링 플랫폼 |
| 9 | 오늘도 무사히, 로그아웃 | 우울감을 안고 사는 개발자의 일상 |
| 10 | 음률의 검무 | 우즈이 텐겐 모티브 박자 액션 |

처음 다섯 개는 세로 화면, 뒤의 다섯 개는 가로 화면이다. 액션 게임이 네 개, 생활·탐험·힐링·일상 계열이 다섯 개, 전략 게임이 하나다. 같은 도구로 만들었어도 유형이 바뀌면 필요한 화면과 조작이 완전히 달라졌다.

## 1. 픽셀 파이터 — 벨트스크롤 액션

<video src="/videos/pickle-games/pickle-games-01-belt-scroll-action.mp4" autoplay muted loop playsinline preload="metadata" aria-label="밤거리에서 터렛과 함께 적을 공격하며 37히트 콤보를 이어가는 픽셀 액션 화면" style="width:100%;max-width:400px;display:block;margin:0 auto;border-radius:12px"></video>

첫 번째 《픽셀 파이터》는 픽셀 그래픽의 벨트스크롤 액션이다. 격투, 화염, 빙결, 메카닉처럼 역할이 다른 캐릭터 네 명 중 하나를 고르고, 스테이지에서 적을 상대한다.

공격 버튼만 있는 구조가 아니다. 방어, 점프, 스킬 두 개, 궁극기까지 있어 세로 화면 아래쪽이 조작 패드로 꽉 찬다. 영상에서는 메카닉 캐릭터가 터렛을 설치해 콤보를 이어간다. 이 유형에서 먼저 확인해야 할 것은 캐릭터가 많은지가 아니라, **좁은 화면에서 버튼을 헷갈리지 않고 누를 수 있는지**였다.

## 2. 램프워커: 버던스의 등불 — 메트로배니아형 액션

<video src="/videos/pickle-games/pickle-games-02-metroidvania-action.mp4" autoplay muted loop playsinline preload="metadata" aria-label="어두운 벽돌 던전에서 발판을 오르며 보라색 오브젝트에 다가가는 액션 화면" style="width:100%;max-width:400px;display:block;margin:0 auto;border-radius:12px"></video>

두 번째 《램프워커: 버던스의 등불》은 어두운 던전을 오르내리는 메트로배니아형 액션이다. 베기, 패링, 대시, 점프, 회복 버튼이 있고, 지도 버튼과 체력 표시가 함께 있다.

영상에서는 발판을 타고 올라가 오브젝트에 닿고, 다른 인물과 만나자 "지도가 갱신되었다"는 메시지가 뜬다. 단순히 오른쪽으로 가는 횡스크롤이 아니라, **갔던 곳과 새로 열린 곳을 기억하게 만드는 구조**가 이 유형의 핵심이다.

## 3. 메타몽의 포코피아 — 몬스터 마을 꾸미기

<video src="/videos/pickle-games/pickle-games-03-monster-village-sim.mp4" autoplay muted loop playsinline preload="metadata" aria-label="풀밭과 연못 사이에 몬스터들이 모인 픽셀 마을을 꾸미는 화면" style="width:100%;max-width:400px;display:block;margin:0 auto;border-radius:12px"></video>

세 번째 《메타몽의 포코피아》는 몬스터들과 함께 마을을 꾸미는 생활 시뮬레이션이다. 아침 시간과 자원이 표시되고, 채집과 제작, 변신과 전환 버튼이 있다.

전투보다 대화와 배치, 수집이 중심이다. "우리만의 마을 — 자유롭게 꾸며보세요"라는 안내처럼, 정해진 스테이지를 깨는 게임이 아니라 **플레이어가 공간을 바꾸는 재미**를 만드는 유형이다. 그래서 액션 게임보다 오브젝트 종류와 상호작용 범위가 중요해진다.

## 4. 섀도우 스윙어 — 흑백 누아르 액션

<video src="/videos/pickle-games/pickle-games-04-noir-swing-action.mp4" autoplay muted loop playsinline preload="metadata" aria-label="비 내리는 흑백 철교 위에서 열차를 쫓는 누아르 액션 화면" style="width:100%;max-width:400px;display:block;margin:0 auto;border-radius:12px"></video>

네 번째 《섀도우 스윙어》는 흑백 화면의 누아르 액션이다. "선로 위의 그림자는 달린다. 열차가 나를 먼저 찾기 전에."라는 문장으로 스테이지가 시작되고, 철골에 줄을 걸어 달리는 열차를 따라간다.

이동과 점프, 공격에 스윙이 더해진다. 색을 빼는 대신 비, 철교, 증기기관차의 실루엣으로 분위기를 만든다. 이 유형에서는 그래픽의 양보다 **한 가지 이동 방식이 장면 전체를 끌고 갈 수 있는지**가 중요했다.

## 5. 작은 세계 여행 — 탑다운 탐험

<video src="/videos/pickle-games/pickle-games-05-topdown-exploration.mp4" autoplay muted loop playsinline preload="metadata" aria-label="밤의 별빛 해변에서 주민과 수집물을 만나는 탑다운 탐험 화면" style="width:100%;max-width:400px;display:block;margin:0 auto;border-radius:12px"></video>

다섯 번째 《작은 세계 여행》은 위에서 내려다보는 탑다운 탐험 게임이다. 별빛 해변, 안개 호수, 단풍 마을, 대나무 골짜기처럼 지역이 나뉘어 있고, 세계 지도에서 각 지역의 특산물과 사는 사람을 확인할 수 있다.

영상에서는 밤 해변을 걸으며 바다 유리를 줍고 주민을 만난다. 전투보다 **어디에 무엇이 있는지 알고, 다음 지역으로 넘어가는 흐름**이 중심이다. 지도가 단순한 메뉴가 아니라 게임의 진행 구조 자체가 된다.

## 6. 농장 마을 — 농장 자동화

<video src="/videos/pickle-games/pickle-games-06-farm-automation.mp4" autoplay muted loop playsinline preload="metadata" aria-label="풍차와 집이 늘어선 마을에서 농사와 생활을 이어가는 횡스크롤 화면" style="width:100%;display:block;border-radius:12px"></video>

여섯 번째 《농장 마을》부터는 가로 화면이다. 마을을 돌아다니며 농사, 낚시, 요리를 하고, 톱니와 벨트로 설비를 연결하는 농장 자동화 게임이다.

이 게임은 따로 성능 최적화 기록을 남겼다. 화면에 그려지는 요소가 많아지면서 프레임 작업이 345ms까지 늘어났고, 낭비를 지운 뒤 그리기 방식을 바꿔 1.7ms까지 줄인 과정은 [피클로 만든 농장 자동화 게임, 프레임 작업 345ms를 1.7ms로 줄이기까지](/ai/game-development/cog-garden-performance-optimization)에 정리했다.

생활 시뮬레이션처럼 보여도, 설비가 늘어나면 결국 **매 프레임 무엇을 다시 그리는가**가 문제가 된다.

## 7. 웹 RTS — 실시간 전략

<video src="/videos/pickle-games/pickle-games-07-web-rts.mp4" autoplay muted loop playsinline preload="metadata" aria-label="기지 건물과 유닛을 선택해 명령을 내리는 픽셀 RTS 화면" style="width:100%;display:block;border-radius:12px"></video>

일곱 번째 《웹 RTS》는 실시간 전략 게임이다. 자원과 인구수가 표시되고, 유닛을 선택해 이동, 공격, 정지 같은 명령을 내린다.

앞의 게임들과 달리 조작 대상이 캐릭터 한 명이 아니다. 선택 상태, 명령 버튼, 미니맵, 자원 표시가 한 화면에 함께 있어야 한다. 이 게임 역시 성능 최적화 과정을 [피클로 만든 웹 RTS, Canvas 2D에서 WebGL2까지 성능 최적화한 기록](/ai/game-development/pixel-frontier-performance-optimization)에 따로 정리했다.

RTS에서는 유닛이 늘어날수록 화면보다 **상태 관리와 명령 처리**가 먼저 복잡해진다.

## 8. 빛의 실타래 — 단순 조작 힐링 플랫폼

<video src="/videos/pickle-games/pickle-games-08-watercolor-exploration.mp4" autoplay muted loop playsinline preload="metadata" aria-label="수채화 산맥과 유적 위를 망토를 펼친 인물이 활공하는 화면" style="width:100%;display:block;border-radius:12px"></video>

여덟 번째 《빛의 실타래》는 조작을 단순하게 두고 풍경을 따라가는 힐링 플랫폼 게임이다. 수채화 배경 위에서 망토를 펼친 인물이 유적 사이를 활공하고, 봉인 비석을 찾아가며, 활공과 공명 버튼으로 이동한다.

적과 점수보다 풍경과 이동감이 중심이다. 조작이 단순한 만큼 버튼을 익히는 재미보다, 천천히 이동하며 장면을 보는 시간이 게임의 본체가 된다. 버튼이 적고 화면이 비어 있을수록 배경과 캐릭터 움직임이 어긋나면 바로 눈에 띄어서, 기능을 늘리는 것보다 **한 장면이 그림처럼 이어지는지**가 중요했다.

## 9. 오늘도 무사히, 로그아웃 — 우울감을 안고 사는 개발자의 일상

<video src="/videos/pickle-games/pickle-games-09-developer-life-sim.mp4" autoplay muted loop playsinline preload="metadata" aria-label="수채화 라멘집에서 한 끼를 먹는 개발자의 일상 화면" style="width:100%;display:block;border-radius:12px"></video>

아홉 번째 《오늘도 무사히, 로그아웃》은 우울감을 가지고 살아가는 개발자 주인공의 일상을 표현한 게임이다. 경영 게임이 아니다. 날짜와 시간이 흐르고, 지도와 일기가 있어 하루하루의 장면을 따라간다.

영상에서는 30일차 저녁, 라멘집에서 따뜻한 한 끼를 먹고, 개발자 일기에 공감했다는 리뷰를 확인한다. 큰 사건이 일어나는 게임이 아니라, 우울한 날에도 밥을 먹고, 누군가의 한 줄을 읽고, 하루를 마치는 장면이 쌓인다. 제목의 "오늘도 무사히"는 성과를 냈다는 뜻이 아니라, **오늘 하루를 무사히 넘겼다는 뜻**에 가깝다.

## 10. 음률의 검무 — 우즈이 텐겐 모티브 박자 액션

<video src="/videos/pickle-games/pickle-games-10-rhythm-slash-action.mp4" autoplay muted loop playsinline preload="metadata" aria-label="붉은 달 아래 유곽 거리에서 11연격을 이어가는 박자 액션 화면" style="width:100%;display:block;border-radius:12px"></video>

마지막 《음률의 검무》는 《귀멸의 칼날》 환락의 거리편의 우즈이 텐겐을 모티브로 한, 박자에 맞춰 베는 액션 게임이다. 붉은 달 아래 유곽 거리가 배경이고, 음률과 박자가 전투의 중심이다. 적의 예고 링이 닫히는 순간 베면 자동으로 패링되고, 네 박을 완성하면 오의가 열린다. 회피, 점프, 베기, 오의 버튼이 있다.

단순히 빠르게 누르는 게임이 아니다. 공격 예고와 박자 표시, 연격 수와 점수가 한 화면에서 맞아야 한다. 이 유형에서는 캐릭터 움직임만큼 **언제 눌러야 하는지를 화면이 정확히 알려주는지**가 중요했다.

## 9일 동안 유형을 바꿔보며 남은 것

열 개를 놓고 보면, 피클로 만들 수 있는지의 문제보다 **유형마다 먼저 무너지는 지점이 다르다**는 것이 보인다.

- 액션 게임은 버튼 배치와 입력 반응이 먼저 문제 된다.
- 생활·탐험 게임은 상호작용과 상태가 쌓이는 구조가 중요하다.
- RTS는 선택과 명령, 많은 유닛의 상태 관리가 복잡해진다.
- 단순 조작 힐링 게임은 기능보다 화면의 일관성과 이동감이 먼저 눈에 띈다.
- 일상을 표현하는 게임은 큰 사건보다, 하루를 넘기는 작은 장면이 쌓여야 한다.

처음에는 세로 화면으로 한 캐릭터를 움직이는 게임이 많았고, 뒤로 갈수록 가로 화면에서 마을, 전장, 인생 전체를 다루는 게임이 늘었다. 2026년 12월 12일부터 20일까지의 기록은 완성작 목록이라기보다, **어떤 유형이 어떤 화면과 구조를 요구하는지 확인한 실험 목록**에 가깝다.
