import './App.css';
import PchClassComp from './components/PchClassComp';
import PchFuncComp from './components/PchFuncComp';
import PchJsxExpression from './components/PchJsxExpression';

function App() {
  return (
    <div className="container border">
        <h1>Làm việc với các thành phần cơ bản trong ReactJs</h1>
        <hr/>
        <PchJsxExpression />

        <PchFuncComp />
        <PchFuncComp name="Công Hiếu" age="18"></PchFuncComp>

        <PchClassComp ></PchClassComp>
        <PchClassComp fullName="Phạm Công Hiếu" company="FitNTU" />
        <PchClassComp fullName="Cong Hieu" company="K22CNTx" />
    </div>
  );
}

export default App;