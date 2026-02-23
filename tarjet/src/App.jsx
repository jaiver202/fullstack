import NavBar from './components/layout/Navbar';
import ProfileCard from './components/ProfileCard';
import jaiverImage from './assets/jaiverImage.jpg';

function App() {
  
  const user = {
    name: "Jaiver vargas",
    role: "adult film producer xxx.",
    followers: 312,
    posts: 48,
    imageUrl: jaiverImage,
    isVerified: true
  };
//
  return (
    <div className="app">
      <NavBar />
      <main style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        padding: '50px 20px' 
      }}>
        
        <ProfileCard 
          name={user.name}
          role={user.role}
          followers={user.followers}
          posts={user.posts}
          imageUrl={user.imageUrl}
          isVerified={user.isVerified}
        />
      </main>
    </div>
  );
}

export default App;