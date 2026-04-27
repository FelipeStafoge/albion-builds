import { useAlbionItems } from "../../queries/CreateBuild/CreateBuild";

const Home = () => {
  const TESTE = useAlbionItems({ q: "sword" });

  console.log(TESTE);

  return <div>HOME</div>;
};

export default Home;
