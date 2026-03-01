# Vercel로 무료 배포하기 (초보자용)

MAISON 쇼핑몰 프로젝트를 Vercel에 배포하는 방법을 단계별로 안내합니다.

---

## 준비물

- 이 프로젝트 폴더가 컴퓨터에 있음 ✅
- GitHub 계정 (없으면 https://github.com 에서 무료 가입)
- Vercel 계정 (아래 2단계에서 가입)

---

## 1단계: GitHub에 프로젝트 올리기

Vercel은 GitHub에 있는 코드를 가져와서 배포합니다. 먼저 코드를 GitHub에 올려야 합니다.

### 1-1. GitHub에서 새 저장소 만들기

1. https://github.com 에 로그인
2. 오른쪽 위 **+** 클릭 → **New repository** 선택
3. **Repository name**에 예: `Shoppingmall` 또는 `maison-website` 입력
4. **Public** 선택
5. **"Add a README file"** 체크 해제 (이미 로컬에 프로젝트가 있으므로)
6. **Create repository** 클릭
7. 생성된 페이지에서 **저장소 주소**를 복사해 두기  
   예: `https://github.com/내아이디/Shoppingmall.git`

### 1-2. 컴퓨터에서 터미널 열기

- **VS Code / Cursor** 사용 중이면: 상단 메뉴 **터미널** → **새 터미널**
- 또는 **Windows 키** 누르고 `cmd` 또는 `PowerShell` 입력 후 실행

### 1-3. 프로젝트 폴더로 이동

터미널에 아래를 **한 줄씩** 입력하고 Enter 칩니다.

```powershell
cd "c:\My Projects\cursorstudy\Shoppingmall"
```

### 1-4. Git 초기화 및 첫 커밋

아래 명령어를 **순서대로** 입력합니다.

```powershell
git init
git add .
git commit -m "첫 배포: MAISON 웹사이트"
```

### 1-5. GitHub 저장소와 연결 후 올리기

`https://github.com/내아이디/저장소이름.git` 대신 **본인이 만든 저장소 주소**를 넣습니다.

```powershell
git remote add origin https://github.com/내아이디/저장소이름.git
git branch -M main
git push -u origin main
```

- **비밀번호**를 물어보면: GitHub **비밀번호가 아니라** **Personal Access Token**을 입력해야 할 수 있습니다.  
  - GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Generate new token**  
  - 권한에 `repo` 체크 후 생성한 토큰을 복사해서 비밀번호 자리에 붙여넣기

여기까지 하면 GitHub에 프로젝트가 올라간 상태입니다.

---

## 2단계: Vercel 가입 및 GitHub 연결

1. 브라우저에서 **https://vercel.com** 접속
2. **Sign Up** 클릭
3. **Continue with GitHub** 선택 → GitHub 로그인 허용
4. 가입이 끝나면 Vercel 대시보드로 이동

---

## 3단계: Vercel에서 프로젝트 배포하기

1. Vercel 대시보드에서 **Add New...** → **Project** 클릭
2. **Import Git Repository** 목록에 방금 올린 **저장소 이름**이 보입니다.  
   - 안 보이면 **Configure GitHub App** 또는 **Adjust GitHub App Permissions**에서 저장소 접근 권한 허용
3. 해당 저장소 오른쪽 **Import** 클릭
4. **Configure Project** 화면:
   - **Framework Preset**: Next.js (자동 선택되어 있음)
   - **Root Directory**: 비워 두기 (기본값)
   - **Build Command**: `npm run build` (기본값)
   - **Output Directory**: 비워 두기 (기본값)
5. **Deploy** 버튼 클릭
6. 1~2분 정도 기다리면 **Building...** → **Ready** 로 바뀝니다.

---

## 4단계: 배포 완료 확인

1. **Congratulations** 화면이 나오면 **Visit** 버튼 클릭
2. 또는 프로젝트 페이지에서 **도메인** 주소 클릭  
   예: `https://shoppingmall-xxxxx.vercel.app`
3. 브라우저에서 MAISON 사이트가 열리면 배포 성공입니다.

---

## 자주 묻는 것

**Q. 코드를 수정했는데 반영하려면?**  
→ 로컬에서 수정 후 아래처럼 다시 커밋하고 푸시하면, Vercel이 자동으로 다시 배포합니다.

```powershell
cd "c:\My Projects\cursorstudy\Shoppingmall"
git add .
git commit -m "내용 수정"
git push
```

**Q. 주소를 내 도메인으로 바꿀 수 있나요?**  
→ Vercel 프로젝트 **Settings** → **Domains**에서 본인 도메인을 연결할 수 있습니다.

**Q. 배포가 실패해요.**  
→ Vercel 대시보드에서 해당 프로젝트 → **Deployments** → 실패한 항목 클릭 → **Building** 로그를 열어 에러 메시지를 확인해 보세요.  
- 대부분 `npm install` 또는 `npm run build` 단계 오류입니다.  
- 로컬에서 `npm run build`가 성공하는지 먼저 확인하는 것이 좋습니다.

---

정리: **GitHub에 코드 올리기** → **Vercel 가입** → **Import로 저장소 선택** → **Deploy** 순서만 지키면 됩니다.
