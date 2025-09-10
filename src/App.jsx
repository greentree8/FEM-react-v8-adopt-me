import { Link, BrowserRouter, Routes, Route } from 'react-router-dom';

import { createRoot } from 'react-dom/client';
import Pet from './Pet';
import SearchParams from './SearchParams';
import { StrictMode } from 'react';
import Details from './Details';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';


const queryClient = new QueryClient( {
  defaultOptions: {
    queries: {
      // staleTime: 1000 * 60 * 10, // 10 minutes
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  }
})
// const App = () => {
//   return React.createElement(
//     'div',
//     {},
//     React.createElement('h1', null, ['Adopt Me!']),
//     React.createElement(Pet, {
//       animal: 'Dog',
//       name: 'Luna',
//       breed: 'Havanese',
//     }),
//     React.createElement(Pet, {
//       animal: 'Bird',
//       name: 'Pepper',
//       breed: 'Cockatiel',
//     }),
//     React.createElement(Pet, {
//       animal: 'Cat',
//       name: 'Doink',
//       breed: 'Mixed',
//     }),
//     React.createElement(
//       'p',
//       {},
//       React.createElement(Pet, {
//         animal: 'thing',
//         name: 'Thing',
//         breed: 'Mixed',
//       })
//     ) // just to show that you can nest components anywhere
//   );
// };


const App = () => {
  return (
    <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <header>
      <Link to="/">Adopt Me me me!</Link>
    </header>
      <h1>Adopt me jsx</h1>
      <Routes>
        <Route path='/details/:id' element={<Details />}/>
        <Route path='/' element={ <SearchParams />} />
      </Routes>
    </QueryClientProvider>
    
    </BrowserRouter>
  );
}
const container = document.getElementById('root');
// old way: legacy mode: (and requires jsx)
// ReactDOM.render(<App />, container);
// new way with concurrent mode:
const root = createRoot(container);
root.render(<App />);
