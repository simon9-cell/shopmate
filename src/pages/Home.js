 import {Card} from '../components'
 import {default as useTitle} from '../hooks/useTitle'
const Home = ({title}) => {
     useTitle(title)
  return (
    <main>
      <section className="max-w-7xl py-12 mx-auto ">
       <Card />
      </section>
    </main>
  );
};

export default Home;
