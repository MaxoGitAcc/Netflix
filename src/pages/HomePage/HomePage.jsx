import { Navbar } from '../../components/Navbar'
import { HomeRegister } from './HomeRegister'
import { HomeTrendingNow } from './HomeTrendingNow'
import { HomeMoreRJ } from './HomeMoreRJ'
import { HomeAskedQ } from './HomeAskedQ'
import { HomeLinks } from './HomeLinks'


export function HomePage() {
    return (
        <>

            <Navbar />
            <HomeRegister />
            <div className='bg-gradient-to-br from-black to-red-800'>
                <HomeTrendingNow />
                <HomeMoreRJ />
                <HomeAskedQ />
                <HomeLinks />
            </div>
            
        </>
    )
}
