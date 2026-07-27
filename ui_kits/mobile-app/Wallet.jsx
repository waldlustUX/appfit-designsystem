// Wallet screen — prepaid card, stamps, coupons, barcode.
(function () {
  const NS = window.MobileWebComponentDesignSystem_3953c8;

  function WalletScreen() {
    const { Header, GiftCard, Progress, CouponCard, Barcode, Icon, Divider } = NS;
    const img = "../../assets/images/promo-coffee-chill.png";
    return (
      <React.Fragment>
        <Header title="지갑" showBack={false} actions={<Icon name="Setting24" size={24} />} />
        <div className="scroll">
          <div className="sec">
            <GiftCard brand="WALDLUST" balance="30,000원" number="•••• •••• •••• 1234" />
          </div>
          <Divider variant="block" />
          <div className="sec">
            <h2 className="sec-title">스탬프 · 7 / 10</h2>
            <div className="stamps">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="stamp" style={{ background: i < 7 ? "var(--color-core-primary-002)" : "var(--surface-background-raised)" }}>
                  <Icon name="Stamp24" size={20} style={{ color: i < 7 ? "#fff" : "var(--icon-disabled)" }} />
                </div>
              ))}
            </div>
          </div>
          <Divider variant="block" />
          <div className="sec">
            <h2 className="sec-title">내 쿠폰</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <CouponCard title="아메리카노 무료" desc="신규가입 감사 쿠폰" value="무료" expiry="~2026.03.31" image={img} />
              <CouponCard title="3,000원 할인" desc="5만원 이상 구매 시" value="3,000원" expiry="~2026.02.28" image={img} />
            </div>
          </div>
          <Divider variant="block" />
          <div className="sec">
            <h2 className="sec-title">멤버십 바코드</h2>
            <Barcode value="8801234 567890" />
          </div>
        </div>
      </React.Fragment>
    );
  }
  window.WalletScreen = WalletScreen;
})();
