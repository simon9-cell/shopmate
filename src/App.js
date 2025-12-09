
import './App.css';
import {Header, Footer} from './components/index'
import {default as AllRoutes} from './routes/AllRoutes'

function App() {
  return (
    <div className='App'>
     <Header />
    <AllRoutes />
     <Footer />
    </div>
  );
}

export default App;
