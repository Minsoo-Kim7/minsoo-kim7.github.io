# minsoo-kim7.github.io

Minsoo Kim의 개인 홈페이지 소스입니다. 이 저장소의 `main` 브랜치에 있는 파일이 그대로 <https://minsoo-kim7.github.io> 에 보입니다. 빌드 과정은 없습니다.

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 내용. 고칠 일이 있으면 대부분 이 파일입니다. |
| `assets/style.css` | 디자인(색, 글꼴, 배치). 맨 위 `:root` 블록의 값만 바꿔도 색과 글꼴이 바뀝니다. |
| `assets/site.js` | 다크 모드 전환, 이메일 복사 버튼 |
| `favicon.svg` | 브라우저 탭 아이콘 |
| `.nojekyll` | GitHub Pages가 파일을 가공하지 않고 그대로 내보내게 하는 표시 |

## 꺼 둔 구역 켜기

`index.html`에서 `<!-- ①` ~ `<!-- ⑧` 주석이 각 구역의 시작입니다. 아직 내용이 없는 구역은 주석으로 감싸 꺼 두었습니다. 켜려면 구역을 여는 주석 줄과 `… 끝 -->` 줄, 이렇게 두 줄을 지우고 내용을 채웁니다.

| 구역 | 지금 상태 |
|---|---|
| ① 이름·소속·연락처 | 켜짐 (링크 목록과 사진은 꺼 둠) |
| ② Figure 1 | 켜짐 (칠한 칸 없음) |
| ③ 소개 | 켜짐 |
| ④ 연구 주제 | 꺼 둠 |
| ⑤ 논문 | 꺼 둠 |
| ⑥ 학력 | 켜짐 |
| ⑦ 경력 | 꺼 둠 |
| ⑧ 스킬 | 꺼 둠 |

연구 주제나 논문 구역을 켜면, 맨 위 메뉴(`<nav>`) 안에 주석으로 넣어 둔 링크도 같이 꺼내 줍니다.

## 자주 하는 수정

- **연구 분야 표시(Figure 1)**: 칸의 `class="cell"`을 `class="cell is-focus"`로 바꾸면 색이 채워지고, `class="cell is-next"`로 바꾸면 빗금이 됩니다. 그림 아래 설명 문장도 주석에 적어 둔 문장으로 바꿉니다.
- **논문 추가**: `⑤ 논문` 구역의 `<li class="row">…</li>` 블록 하나를 복사해 맨 위에 붙이고 내용을 고칩니다.
- **사진 넣기**: 세로 4:5 비율 사진을 `assets/profile.jpg`로 올리고, ① 구역의 사진 주석을 풉니다.
- **수정 날짜**: 맨 아래 `Last updated …` 문구를 고칩니다.

## 2027년 2~3월에 고칠 곳

입학 전 기준으로 쓴 문장이 세 군데 있고, 각각 바로 위에 주석으로 표시해 두었습니다.

1. ① 구역의 `Incoming integrated M.S./Ph.D. student` → `Integrated M.S./Ph.D. student`
2. ③ 소개의 두 문단을 현재형으로
3. ⑥ 학력의 `Feb 2027 (expected)` → `Feb 2027`

`<head>` 안의 `description`, `og:description` 문장에도 incoming이 들어 있으니 같이 고칩니다.

## 반영하기

GitHub 웹에서 파일을 열어 연필 아이콘으로 고친 뒤 Commit 하거나, 로컬에서 수정하고 push 합니다. 보통 1~2분 뒤 사이트에 반영됩니다.

## 글꼴

Google Fonts에서 불러옵니다: Libertinus Serif, Libertinus Mono, Archivo, Noto Sans KR. 모두 SIL Open Font License입니다.
