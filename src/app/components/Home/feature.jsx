import Example from './Example';
export const Feature=()=>{

    return(
        <div className='text-center mb-30'>
            <h1 className='text-white text-5xl font-bold'>Представленные проекты</h1>
            <p className='m-5 text-white/40 font-bold'>Ознакомьтесь с нашими недавними работами и историями успеха.</p>
            <div className='max-w-300 grid grid-cols-2 mx-auto  gap-5'>
            
            <div className='bg-gradient-to-r from-black/90 via-indigo-900 to-blue-900 p-6 rounded-lg'>
            <Example
            image="/feature/6597b2c82a3c9d887f558aec_6569a7327cb8e22f84c137e9_3.webp"
            />
            <p className='text-white/40 mt-20'>Веб-дизайн & Разработка</p>
            <h2 className='text-white text-4xl'>Финтех-платформа</h2>
            </div>


<div className='bg-gradient-to-r from-black/90 via-indigo-900 to-blue-900 p-6 rounded-lg'>
            <Example
            image="feature/eCommerce-platforms-8.png"
            />
            <p className='text-white/40 mt-20'>UI/UX дизайн</p>
            <h2 className='text-white text-4xl'>Интернет-магазин</h2>
            </div>            

             <div className='bg-gradient-to-r from-black/90 via-indigo-900 to-blue-900 p-6 rounded-lg'>
            <Example
            image="feature/SaaS.png"
            />
            <p className='text-white/40 mt-20'>Панель управления</p>
            <h2 className='text-white text-4xl'>Saas-Брендинг</h2>
            </div>


<div className='bg-gradient-to-r from-black/90 via-indigo-900 to-blue-900 p-6 rounded-lg'>
            <Example
            image="feature/images.jpeg"
            imageClass="h-64 w-full object-cover"
            />
            <p className='text-white/40 mt-20'>Branding</p>
             <h2 className='text-white text-4xl'>Фирменный-стиль</h2>
            </div>

            </div>
            <button className='p-5 bg-white/5 border border-white/20 m-6 rounded-lg text-white font-bold backdrop-blur-3xl 
            shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)] transform transition duration-500 hover:bg-blue-400 hover:scale-x-105
            '>Показать Все Проекты</button>
        </div>
    )
}