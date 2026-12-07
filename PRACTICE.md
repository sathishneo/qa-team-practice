# Simulated QA sprint
Act as a QA engineer, not a student copying solutions. For each ticket: inspect requirements, sync main, branch, implement, run targeted and smoke tests, review diff, commit, push, open PR, inspect CI, request review, merge only after approval/checks, clean up. A solo repository cannot provide independent human approval; use a second collaborator if available or simulate review in chat.

| Ticket | Assignment | Acceptance criteria |
|---|---|---|
| QA-101 | Product search | Keyboard search returns one matching card; unknown term shows empty message and zero cards |
| QA-102 | Category filter | Electronics returns two cards; Accessories returns Laptop Bag only |
| QA-103 | Cart | Adding two different products updates count to 2; clear cart resets count to 0 |
| QA-104 | Sign out | Signed-in user can sign out and sees login again |
| QA-105 | PR feedback | Refactor repeated locator into page object, update same PR |
| QA-106 | Merge conflict | Simulate two engineers editing same locator on different branches; resolve after first merges |
| QA-107 | Urgent task | Stash unfinished work, switch to new fix branch, restore previous work |
| QA-108 | CI failure | Deliberately make an assertion wrong on feature branch, inspect failed CI, fix and push |
| QA-109 | Rebase/revert | Practise on disposable branches; revert a merged harmless change |

## First ticket
Do not modify the application for QA-101. Add tests to tests/products.spec.js using authenticatedProducts fixture and existing methods. Run the file and smoke tests, then show your diff before committing. No solution is supplied intentionally.
