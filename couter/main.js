
const CounterPage = () => {
    let [value, setValue] = React.useState(0);

    return (
        <>
            <div className="container">
                <div className="counter-section">
                    <div className="counter-display">
                        <span id="counterValue" className={`${value === 0 ? "gray" : value > 0 ? "green" : "red" }`}>{value}</span>
                        <p id="counterText">{value === 0 ? `Bằng không` : value > 0 ? `Số dương` : `Số âm`}</p>
                    </div>
                    <div className="counter-controls">
                        <li className="control-btn decrease" onClick={() => setValue(value-1)}>Decrease</li>
                        <li className="control-btn reset" onClick={() => setValue(0)}>Reset</li>
                        <li className="control-btn increase" onClick={() => setValue(value+1)}>Increase</li>
                    </div>
                </div>
                <div className="back-button">
                    <a href="../index.html">Quay lại trang chủ</a>
                </div>
            </div>
        </>
    )
}
const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<CounterPage/>)