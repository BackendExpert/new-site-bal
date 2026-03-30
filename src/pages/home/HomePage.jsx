import React from 'react'
import Hero from './Hero'
import HomeEco from './HomeEco'
import WhyBAL from './WhyBAL'
import Stats from './Stats'

const HomePage = () => {
    return (
        <div>
            <div className="">
                <Hero />
            </div>
            <div className="">
                <Stats />
            </div>
            <div className="">
                <HomeEco />
            </div>
            <div className="">
                <WhyBAL />
            </div>
        </div>
    )
}

export default HomePage