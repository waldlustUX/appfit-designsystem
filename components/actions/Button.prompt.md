**Button** — the primary tap/click action. Use `primary` for the main action, `secondary` for a paired soft action, `line` for a bordered ghost, `text` for inline links.

```jsx
<Button variant="primary" size="lg" fullWidth>주문하기</Button>
<Button variant="secondary" size="lg">담기</Button>
<Button variant="line" size="md">더보기</Button>
<Button variant="text" size="sm">전체보기</Button>
```

Sizes: `lg` (56px, headline actions / bottom bars), `md` (36px, default), `sm` (28px, inline). Pass `disabled` for the muted state. `leftIcon`/`rightIcon` accept an `<Icon />`.
