import Product from './components/ProductCard.jsx'

function App() {
  const products = [
    {
      id: 1,
      name: 'Kendama Wooden',
      price: '350₱',
      description: 'A traditional Japanese toy that improves hand-eye coordination by catching the ball on wooden cups and spike.',
      img: '/toyhobby1.jpg'
    },
    {
      id: 2,
      name: 'Miniature DollHouse',
      price: '1299₱',
      description: 'A detailed craft kit with tiny furniture and decorations perfect for collectors and hobby builders.',
      img: '/toyhobby2.jpg'
    },
    {
      id: 3,
      name: 'Paint by Numbers',
      price: '699₱',
      description: 'A complete painting kit with canvas, paints, and brushes—relaxing activity that helps unleash creativity.',
      img: '/toyhobby3.jpg'
    },
    {
      id: 4,
      name: 'Puzzle Cube Set',
      price: '499₱',
      description: ' A set of classic brain teasers that sharpen memory, focus, and problem-solving skills—fun for kids and adults.',
      img: '/toyhobby4.jpg'
    },
    {
      id: 5,
      name: 'Drone with Camera',
      price: '2899₱',
      description: 'A lightweight drone with HD camera, easy controls, and stable flight great for beginners and aerial photography.',
      img: '/toyhobby5.jpg'
    },
    {
      id: 6,
      name: 'Remote Control Car',
      price: '1499₱',
      description: 'A high-speed off-road RC car with durable tires, shock absorbers, and remote steering—perfect for outdoor fun.',
      img: '/toyhobby6.jpg'
    },
  ]

  return (
    <div className="app">
      <header className="app-header">
          <div className="app-title">
            <img src="/logo.png" alt="jobayn hobby funtoys" className="app-logo" />
            <h1>Shop @ Fun hobby toys supplies</h1>
          </div>
      </header>
      <main className="product-list">
        {products.map(product => (
          <Product key={product.id} products={product} />
        ))}
      </main>
      <footer className="app-footer">
        <p>&copy; 2025 Fun Hobby Toys Shop. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
