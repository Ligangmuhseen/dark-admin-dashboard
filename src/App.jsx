import React from "react";
import Loader from "./components/Loader";
import Layout from "./components/Layout";

const App = () => {
  return (
    <div>
      <Loader/>
      <div className="page-wrapper">

        <Layout>


        </Layout>
        
      </div>
    </div>
  );
};

export default App;
