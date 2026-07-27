// Home screen — banner, category chips, product grid.
const NS = window.MobileWebComponentDesignSystem_3953c8;

function HomeScreen({ onOpenProduct }) {
  const { Header, Banner, Chip, ProductCard, Icon, SquareBadge } = NS;
  const [cat, setCat] = React.useState(0);
  const cats = ["전체", "커피", "티", "디저트", "MD"];
  const products = [
    { name: "아메리카노", sub: "ICE / HOT", price: "4,500원", badge: "BEST" },
    { name: "카페라떼", sub: "ICE / HOT", price: "5,000원" },
    { name: "바닐라 빈 라떼", sub: "ICE / HOT", price: "5,500원", badge: "NEW" },
    { name: "콜드브루", sub: "ICE", price: "5,000원" },
    { name: "말차 라떼", sub: "ICE / HOT", price: "5,800원" },
    { name: "치즈 케이크", sub: "1조각", price: "6,500원" },
  ];
  const img = "../../assets/images/promo-coffee-chill.png";
  return (
    <React.Fragment>
      <Header title="발트루스트" showBack={false} actions={<span style={{ display: "flex", gap: 4 }}><Icon name="Search24" size={24} /><Icon name="Cart24" size={24} /></span>} />
      <div className="scroll">
        <div className="sec" style={{ paddingBottom: 4 }}>
          <Banner src="../../assets/images/banner-morning.png" height={150} current={1} total={3} />
        </div>
        <div className="chips">
          {cats.map((c, i) => <Chip key={i} selected={cat === i} onClick={() => setCat(i)}>{c}</Chip>)}
        </div>
        <div className="sec">
          <h2 className="sec-title">추천 메뉴</h2>
          <div className="grid2">
            {products.map((p, i) => (
              <ProductCard key={i} layout="vertical" style={{ width: "100%" }} name={p.name} sub={p.sub} price={p.price} image={img} badge={p.badge} onClick={() => onOpenProduct(p)} />
            ))}
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
window.HomeScreen = HomeScreen;
