import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <>

            <div className='flex  justify-around lg:gap-130 gap-20 md:gap-44'>
                <div>
                    <h1 className='font-source-serif text-2xl'>
                        Sarah Chen
                    </h1>
                    <img
                        src="Image.png" alt="" className='pt-5' />
                </div>
                <ul className='font-source-serif'>
                    <li className='text-[16px] ml-3 pt-7 text-[#AB0782]'>Home</li>
                 
                        <li className='text-[16px] ml-3 pt-7 underline'>About</li>
                

                    <li className='text-[16px] pt-7 text-[#5F00AD]'>Contact</li>
                </ul>
            </div>

            <div class="h-px bg-[#969696] w-full max-w-7xl mx-auto mt-3 mb-2"></div>

            <div className=' pt-10 lg:ml-25 md:ml-25 ml-10'>
                <h1 className='font-serif font-light lg:text-5xl md:text-4xl text-[28px]' >
                    I'm Sarah Chen, design <br className='block md:hidden' /> student and <br className='hidden md:block lg:hidden' /> explorer of <br className='block md:hidden' /> visual <br className='hidden lg:block' /> languages. I'm <br className='block md:hidden' /> <br className='hidden md:block lg:hidden' /> passionate about <br className='block md:hidden' /> understanding how <br className='block md:hidden' /> <br className='hidden md:block lg:hidden' /> <br className='hidden lg:block' />  different design disciplines <br className='block md:hidden' /> intersect and <br className='hidden md:block lg:hidden' /> create <br className='block md:hidden' /> <br className='hidden lg:block' />  meaningful connections.
                </h1>
            </div>

        </>

    )
}

export default Navbar
