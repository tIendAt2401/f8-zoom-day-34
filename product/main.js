function SkeletonItem() {
    return (
        <article className="card">
            <div className="pory-id skeleton sk-badge"></div>
            <div className="skeleton sk-title" style={{ marginTop: 4 }}></div>
            <div className="skeleton sk-line" style={{ marginTop: 6 }}></div>
            <div className="skeleton sk-line" />
            <div className="skeleton sk-line short" />
            <div className="actions" style={{ gap: 8, marginTop: 10 }}>
                <div className="skeleton sk-btn" style={{ width: 120 }}></div>
            </div>
            <div className="shimmer"></div>
        </article>
    )
}
function Skeleton() {
    const items = [ ...Array(12) ];
    return (
        <section className="grid">
            {items.map((_, index) => (
                <SkeletonItem key={index} />
            ))
            }
        </section>
    );
}
function ProductItem({ product, handleOpenModal }) {
    return (
        <article className="card">
            <span className="post-id">ID: {product.id}</span>
            <h3 className="title">{product.title}</h3>
            <p className="body">{product.body}</p>
            <div className="actions">
                <button
                    className="btn"
                    onClick={handleOpenModal}
                >
                    Detail
                </button>
            </div>
        </article>
    )
}
function Modal({product, handleCloseModal}){
    return (
        <div className="modal show" id={product.id}>
            <div className="modal__content">
                <h3 id="modal-title" className="modal__title">{product.title}</h3>
                <div className="modal__body">{product.body}</div>
                <button className="modal__close" onClick={handleCloseModal}>
                    &times;
                </button>
            </div>
        </div>
    )
}
function Products() {
    const [products, setProducts] = React.useState([]);
    const [isLoading, setLoading] = React.useState(true);
    const [selectedProduct, setSelectedProduct] = React.useState(null);
    React.useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
            .then((res) =>res.json())
            .then((products) => {
                setProducts(products);
                setLoading(false);
            })
    }, [])
    const handleOpenModal = (product) => setSelectedProduct(product);
    const handleCloseModal = () => setSelectedProduct(null);
    return (
        <div className="wrap">
            <h1 className="heading">Products List</h1>
            {isLoading && <Skeleton/>}
            <section className="grid">
                {products.length!==0 && 
                    products.map((product) => (<ProductItem
                        key={product.id}
                        product={product}
                        handleOpenModal={() => handleOpenModal(product)}
                    />))
                }
            </section>
            { selectedProduct && (
                <Modal
                    product={selectedProduct}
                    handleCloseModal = { handleCloseModal}
                />
            )}
        </div>
    )
}
const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(<Products />);