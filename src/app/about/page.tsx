import Image from 'next/image'
import headshot from '@/../public/headshot.jpeg'

const ABOUT_ME_BIO = "Hi, I'm Kelvin. I'm a fullstack software engineer and a graduate of Yale University, where I studied Computer Science. I am currently building EMR technologies for clinicians to save lives. I enjoy solving challenging problems and exploring new technologies."
const CONTACT_BIO = "Interested in connecting? Feel free to reach out through my socials below."

const About = () => {

    return (
        <main className='mx-auto
            flex
            min-h-[75vh]
            w-full
            max-w-6xl
            flex-col
            items-center
            justify-center
            gap-10
            px-6
            py-16
            md:px-12
            lg:flex-row
            lg:gap-16
            lg:px-16'
        >
            <div className='w-full lg:w-2/5 flex items-center justify-center'>
                <Image
                    src={headshot}
                    alt='Kelvin Headshot'
                    className='rounded-2xl object-cover w-60 h-60 md:w-80 md:h-80'
                />
            </div>
            <div className='flex w-full flex-col gap-8 lg:w-3/5'>
                <p className="
                    text-base
                    leading-8
                    text-[var(--foreground-muted)]
                    md:text-lg
                ">
                    {ABOUT_ME_BIO}
                </p>
                 <div className="
                    border-t
                    border-[var(--border)]
                    pt-5
                ">
                    <p className="
                        text-sm
                        text-[var(--foreground-muted)]
                    ">
                        {CONTACT_BIO}
                    </p>
                </div>
            </div>
        </main>
    )

}

export default About