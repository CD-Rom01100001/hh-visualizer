import {Outlet, Link, useLocation} from 'react-router-dom'
import { Button } from "./components/ui/button"
import { paths } from "./routes/paths"

const App = () => {

  const {pathname} = useLocation()// показывает текущий путь

  const buttonBehavior = (path: string) => {
    console.log(pathname)
    return pathname === path ? 'default' : 'outline'
}
  return (
    <div className='min-h-dvh flex flex-col w-full'>

      <header className='border-b'>

        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link to={paths.home} className='font-semibold'>HH Visualizer</Link>

          <nav className='ml-auto flex gap-2'>
            <Button variant={buttonBehavior(paths.home)}>
              <Link to={paths.home}>Главная</Link>
            </Button>
            <Button variant={buttonBehavior(paths.search)}>
              <Link to={paths.search}>Поиск</Link>
            </Button>
            <Button variant={buttonBehavior(paths.favorites)}>
              <Link to={paths.favorites}>Избранное</Link>
            </Button>
          </nav>

        </div>

      </header>

      <main className='flex-1'>
        <div className="max-w-6x1 mx-auto px-4 py-6">
          <Outlet/>
        </div>
      </main>

    </div>
  )
}

export default App
