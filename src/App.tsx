import { BrowserRouter, Route, Routes } from "react-router";
import allApplicationRoutes from "./app/routes";
import { Searchbar } from "./app/components/Searchbar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {allApplicationRoutes.map((route) => (
          <Route
            key={route.key}
            path={route.path}
            element={
              <>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100vh",
                  }}
                >
                  <Searchbar />

                  <div
                    style={{
                      flex: 1,
                      backgroundColor: "#d3d3d3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "0px 100px",
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: "white",
                        height: "100%",
                        width: "100%",
                      }}
                    >
                      {route.component()}
                    </div>
                  </div>
                </div>
              </>
            }
          />
        ))}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
