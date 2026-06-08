import './App.css';
import MenuBar from './components/MenuBar/MenuBar';
import MarketTrends from './components/MarketTrends/MarketTrends';
import useEthPrice from './hooks/useEthPrice';

function App() {
  const ethData = useEthPrice();

  return (
    <div className="app" id="app-root">
      <MenuBar ethData={ethData} />
      <MarketTrends ethData={ethData} />
    </div>
  );
}

export default App;
