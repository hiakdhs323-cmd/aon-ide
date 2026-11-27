# 아온 언어와 코드 스튜디오

`index.html`을 브라우저에서 열고 **실행**을 눌러보세요. 처음 실행할 때 파이썬 실행기와 편집기 자원을 인터넷에서 내려받습니다. 왼쪽 **예제**의 **호환성 테스트 1,000개**를 누르면 같은 브라우저에서 테스트가 실행됩니다.

```python
변수이름 = ("ㅎㅇ")

for i in range(10):
    print(변수이름)
```

## 브라우저 편집기

- 파이썬 문법 색상, 줄 번호, 네 칸 들여쓰기, `Ctrl+Enter` 실행을 지원합니다.
- 왼쪽 파일 탐색기에서 `.aon` 파일을 만들고 위쪽 탭에서 여러 파일을 편집합니다. 같은 프로젝트에 있는 `도구.aon`은 `import 도구`로 가져올 수 있습니다. **저장**은 현재 파일을 다운로드합니다.
- `input()`이 호출되면 아래 터미널에서 실행이 멈춰 기다립니다. 답을 적고 Enter를 누르면 같은 실행이 이어집니다. **EOF** 또는 `Ctrl+D`로 입력을 끝낼 수 있습니다. 대화형 입력은 WebAssembly JSPI를 지원하는 브라우저에서 동작합니다.
- 예제 **NumPy**는 브라우저 런타임에 준비된 패키지를 불러옵니다. **PyPI 패키지** 예제는 `humanize`를 설치합니다. 직접 설치할 때는 왼쪽 패키지 설정에 `humanize` 또는 `humanize==4.12.3` 형식으로 입력한 뒤 코드에서 `import`를 쓰세요.
- **중지**는 실행을 종료하고, 다음 실행은 엔진을 다시 시작합니다. 프로젝트는 이 브라우저에 저장되며 다른 브라우저로 옮기려면 파일을 내려받으세요.

브라우저는 Pyodide에 포함된 CPython 3.13을 사용합니다. 순수 파이썬 휠과 Pyodide 호환 바이너리 휠을 설치할 수 있습니다. Windows나 Linux용 네이티브 확장, 데스크톱 GUI, 운영체제 프로세스가 필요한 패키지는 PC에서 실행하세요. [Pyodide 패키지 문서](https://pyodide.org/en/0.29.4/usage/loading-packages.html)

## PC에서 실행하기

`aon.cjs`, `hello.aon`, `compatibility.aon`을 같은 폴더에 둡니다. Node.js와 Python 3.11 이상을 사용하는 환경에서 아래 명령을 실행할 수 있습니다.

```text
node aon.cjs hello.aon
node aon.cjs run 프로그램.aon 인수1 인수2
node aon.cjs --version
node aon.cjs test
```

일반 파이썬 모듈은 그대로 가져올 수 있습니다. 같은 폴더에 있는 `도구.aon`도 `import 도구`로 가져올 수 있습니다. 설치된 파이썬에 맞는 패키지를 설치하려면 같은 실행기에서 pip를 호출하세요.

```text
node aon.cjs deps install humanize
```

가상 환경을 쓸 때는 해당 환경의 Python 실행 파일 경로를 `AON_PYTHON`에 지정하면 실행과 패키지 설치에 같은 인터프리터를 사용합니다.

## 호환 범위

아온은 새 파일 확장자 `.aon`에서 CPython의 문법을 사용합니다. 브라우저와 PC가 서로 다른 Python 버전을 쓰면 버전별 새 문법과 라이브러리 지원이 달라질 수 있습니다. 1,000개라는 수는 파이썬 문법 20개 범주를 각 50개 입력 조합으로 실제 실행한 검증 케이스 수입니다. [CPython 문법 명세](https://docs.python.org/3.11/reference/grammar.html)
