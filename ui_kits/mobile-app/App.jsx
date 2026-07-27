// App shell — bottom navigation + product order sheet + toast.
(function () {
  const NS = window.MobileWebComponentDesignSystem_3953c8;
  const { BottomNavigation, BottomSheet, Thumbnail, AmountCtrl, PaymentButton, RadioButton, Toast, FloatingActionButton } = NS;

  function App() {
    const [tab, setTab] = React.useState(0);
    const [product, setProduct] = React.useState(null);
    const [qty, setQty] = React.useState(1);
    const [temp, setTemp] = React.useState(0);
    const [toast, setToast] = React.useState(false);

    const openProduct = (p) => { setProduct(p); setQty(1); setTemp(0); };
    const addToCart = () => { setProduct(null); setToast(true); setTimeout(() => setToast(false), 2200); };

    const navItems = [
      { icon: "Home24", label: "홈" },
      { icon: "Coupon24", label: "지갑" },
      { icon: "Stamp24", label: "스탬프" },
      { icon: "Gift24", label: "선물함" },
      { icon: "More24", label: "전체" },
    ];

    return (
      <div className="phone">
        {tab === 1 ? <window.WalletScreen /> : <window.HomeScreen onOpenProduct={openProduct} />}

        {tab === 0 && (
          <div className="fabwrap"><FloatingActionButton icon="CustomerService24" size="lg" /></div>
        )}

        <BottomNavigation items={navItems} value={tab} onChange={setTab} />

        {product && (
          <BottomSheet title={product.name} onDismiss={() => setProduct(null)}
            footer={<PaymentButton price={product.price} label="담기" onClick={addToCart} />}>
            <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
              <Thumbnail src="../../assets/images/promo-coffee-chill.png" shape="rounded" size={88} />
              <div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, color: "var(--text-primary)" }}>{product.name}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--text-third)", marginTop: 4 }}>{product.sub}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, color: "var(--text-primary)", marginTop: 8 }}>{product.price}</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, color: "var(--text-secondary)" }}>온도</div>
              <div style={{ display: "flex", gap: 20 }}>
                <RadioButton checked={temp === 0} onChange={() => setTemp(0)} label="ICE" />
                <RadioButton checked={temp === 1} onChange={() => setTemp(1)} label="HOT" />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, color: "var(--text-secondary)" }}>수량</span>
              <AmountCtrl value={qty} onChange={setQty} />
            </div>
          </BottomSheet>
        )}

        {toast && (
          <div style={{ position: "fixed", left: "50%", bottom: 96, transform: "translateX(-50%)", zIndex: 2000 }}>
            <Toast state="success">장바구니에 담았습니다</Toast>
          </div>
        )}
      </div>
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(<App />);
})();
