const weatherData = {
  "hanoi": {id:1, name: "Hà Nội", temp: 28, weather: "Nắng", humidity: 65, icon:'./icons/icon1.png'},
  "hcm": {id:2, name: "TP.HCM", temp: 32, weather: "Có mây", humidity: 78, icon:'./icons/icon2.png'},
  "danang": {id:3, name: "Đà Nẵng", temp: 30, weather: "Mưa nhẹ", humidity: 82, icon:'./icons/icon3.png' }
};

function DropDownItem({cityKey ,city}){
    return (
        <option value={cityKey}>{city.name}</option>
    )
}
function MainDisplay({city}){
    if(!city) return null;
    return (
        <div className="w-mid">
            <div className="city">{city.name}</div>
            <div className="desc">{city.weather}</div>
            <div className="icon">
                <img src={city.icon} alt="Image" className="w-img" />
            </div>
            <div className="temp">
                <span>{city.temp}</span>
                <span className="deg">°C</span>
            </div>
        </div>
    )
}
function FooterDisplay({city}){
    if(!city) return null;
    return (
        <div className="w-bottom">
            <div className="w-col">
                <span className="label">humidity</span>
                <span className="value">{`${city.humidity}%`}</span>
            </div>
            <div className="w-col">
                <span className="label">temp</span>
                <span className="value">{`${city.temp}°C`}</span>
            </div>
            <div className="w-col">
                <span className="label">weather</span>
                <span className="value">{`${city.weather}`}</span>
            </div>
            
        </div>
    )
}
function App(){
    const [selected, setSelected] = React.useState("hanoi");
    let city=weatherData[selected];
    return (
        <div className="container">
            <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                {
                    Object.entries(weatherData).map( ([key, city])=> (
                        <DropDownItem key={city.id} cityKey={key} city={city}/>
                    ))
                }
            </select>
            <MainDisplay city={city}/>
            <FooterDisplay city={city}/>
        </div>
    )
}
const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(<App />);