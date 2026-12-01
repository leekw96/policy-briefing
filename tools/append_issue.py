"""새 호의 항목을 data/briefings.js 끝에 추가합니다.

사용법:
    python3 tools/append_issue.py new_rows.json                     # HR 정책 (data/briefings.js)
    python3 tools/append_issue.py --target consumer new_rows.json   # TM·소비자 정책 (data/consumer.js)

new_rows.json 은 항목 객체의 JSON 배열입니다. 필드는 README의 "데이터 형식"을 따릅니다.
같은 호 번호가 이미 있으면 추가하지 않고 멈춥니다(중복 방지).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "data"
TARGETS = {
    "hr": (ROOT / "briefings.js", "window.BRIEFING_ROWS = ", {"노무", "급여", "복지", "세무"}),
    "consumer": (ROOT / "consumer.js", "window.CONSUMER_ROWS = ", {"개인정보", "TM 규제", "포인트·결제", "표시·광고"}),
}
DATA, PREFIX, AREAS = TARGETS["hr"]
KINDS = {"꼭 볼 것", "동향", "대응", "일정", "후속"}
REQUIRED = ["호", "발행일", "대상기간", "구분", "항목", "검토"]
NEED_SOURCE = {"꼭 볼 것", "동향"}


def load():
    text = DATA.read_text(encoding="utf-8")
    i = text.index(PREFIX)
    header = text[:i]
    body = text[i + len(PREFIX):].strip()
    body = re.sub(r";\s*$", "", body)
    return header, json.loads(body)


def check(rows):
    if not isinstance(rows, list) or not rows:
        sys.exit("오류: 새 항목 배열이 비어 있습니다.")
    for n, r in enumerate(rows, 1):
        for f in REQUIRED:
            if r.get(f) in (None, ""):
                sys.exit(f"오류: {n}번째 항목에 '{f}'가 없습니다.")
        if r["구분"] not in KINDS:
            sys.exit(f"오류: {n}번째 항목의 구분 '{r['구분']}'은 허용되지 않습니다.")
        if r.get("분야") and r["분야"] not in AREAS:
            sys.exit(f"오류: {n}번째 항목의 분야 '{r['분야']}'은 허용되지 않습니다. 허용: {sorted(AREAS)}")
        if r["구분"] in NEED_SOURCE and not str(r.get("URL", "")).startswith("http"):
            sys.exit(f"오류: {n}번째 항목({r['항목']})에 원문 URL이 없습니다.")
        r["호"] = int(r["호"])
        for k, v in list(r.items()):
            if isinstance(v, str):
                r[k] = v.lstrip("'")
            if v is None:
                del r[k]


def main():
    global DATA, PREFIX, AREAS
    args = sys.argv[1:]
    target = "hr"
    if len(args) == 3 and args[0] == "--target" and args[1] in TARGETS:
        target = args[1]
        args = args[2:]
    if len(args) != 1:
        sys.exit(__doc__)
    DATA, PREFIX, AREAS = TARGETS[target]
    new = json.loads(Path(args[0]).read_text(encoding="utf-8"))
    check(new)
    header, rows = load()
    have = {int(r["호"]) for r in rows}
    issues = {r["호"] for r in new}
    dup = issues & have
    if dup:
        sys.exit(f"중단: 제{sorted(dup)}호가 이미 있습니다.")
    rows.extend(new)
    DATA.write_text(header + PREFIX + json.dumps(rows, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(f"추가 완료: 호 {sorted(issues)}, {len(new)}건 (전체 {len(rows)}건)")


if __name__ == "__main__":
    main()
