import { useState } from "react";
import { Container } from "./style";

export const Searchbar = () => {
  const [searchValue, setSearchValue] = useState<string>("");


  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container>
        <input
          onChange={(e) => {
            if (e.target.value.trim()) setSearchValue(e.target.value);
          }}
          placeholder="Digite um valor"
          style={{ width: "500px", height: "30px" }}
        />
      </Container>
    </div>
  );
};
