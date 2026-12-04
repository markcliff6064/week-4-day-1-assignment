import NavBar from './components/NavBar';
import ProfileCard from './components/ProfileCard';
import StarRating from './components/StarRating';
import PriceTag from './components/PriceTag';
import AlertBox from './components/AlertBox';
import ProductCard from './components/ProductCard';
import TeamPage from './components/TeamPage';

// Sample navigation links for the NavBar.
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Team', href: '#team' }
];

// Sample products: two are available and two are out of stock.
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    price: 4500,
    rating: 5,
    inStock: true
  },
  {
    id: 2,
    name: 'Smart Watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    price: 6200,
    rating: 4,
    inStock: true
  },
  {
    id: 3,
    name: 'Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
    price: 18500,
    rating: 5,
    inStock: false
  },
  {
    id: 4,
    name: 'Travel Backpack',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    price: 3500,
    rating: 3,
    inStock: false
  }
];

// Six sample team members with Kenyan names.
const teamMembers = [
  {
    name: 'Amina Wanjiku',
    role: 'Lead Developer',
    avatar: 'https://i.pravatar.cc/150?img=1',
    bio: 'Enjoys building useful and reliable web applications.'
  },
  {
    name: 'Brian Ochieng',
    role: 'UI Designer',
    avatar: 'https://i.pravatar.cc/150?img=2',
    bio: 'Interested in clean and easy-to-use designs.'
  },
  {
    name: 'Faith Njeri',
    role: 'Frontend Developer',
    avatar: 'https://i.pravatar.cc/150?img=3',
    bio: 'Builds responsive pages using modern web tools.'
  },
  {
    name: 'Kevin Mwangi',
    role: 'Backend Developer',
    avatar: 'https://i.pravatar.cc/150?img=4',
    bio: 'Works with databases and server-side code.'
  },
  {
    name: 'Winnie Atieno',
    role: 'Project Coordinator',
    avatar: 'https://i.pravatar.cc/150?img=5',
    bio: 'Helps the team plan tasks and meet deadlines.'
  },
  {
    name: 'David Kiptoo',
    role: 'QA Tester',
    avatar: 'https://i.pravatar.cc/150?img=6',
    bio: 'Tests applications and reports problems clearly.'
  }
];

function App() {
  return (
    <div id="home">
      {/* Task 1: NavBar component receives a brand and an array of links. */}
      <NavBar brand="Tech Store" links={navLinks} />

      <main className="page-container">
        <h1>React Components Practice</h1>
        <p className="intro">
          A simple page demonstrating reusable React components and props.
        </p>

        <section className="section">
          <h2>Task 1: Basic Components</h2>

          <div className="demo-grid">
            <div className="demo-box">
              <h3>ProfileCard</h3>
              <ProfileCard
                name="Mark Mukami"
                title="Software Development Student"
                avatar="https://i.pravatar.cc/150?img=12"
                location="Nairobi, Kenya"
              />
            </div>

            <div className="demo-box">
              <h3>StarRating</h3>
              <StarRating rating={3} />
            </div>

            <div className="demo-box">
              <h3>PriceTag</h3>
              <PriceTag price={2000} discount={25} />
            </div>

            <div className="demo-box">
              <h3>AlertBox</h3>
              <AlertBox type="success" message="Your work was saved.">
                <p>You can continue to the next step.</p>
              </AlertBox>
              <AlertBox type="warning" message="Please check your details." />
              <AlertBox type="error" message="Something went wrong." />
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <h2>Task 2: Product Cards</h2>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                rating={product.rating}
                inStock={product.inStock}
              />
            ))}
          </div>
        </section>

        <section className="section" id="team">
          <TeamPage members={teamMembers} />
        </section>
      </main>
    </div>
  );
}

export default App;
