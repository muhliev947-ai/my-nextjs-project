import Example from "../Home/Example";  '../Home/Example';
export const Port =()=>{

    return(
        <div>
            <div className="text-center">
                <h2 className='text-white text-5xl font-bold'>Наше Портфолио</h2>
                <p className='m-5 text-white/40 font-bold'>Ознакомьтесь с нашими последними работами и узнайте, как мы помогли компаниям достичь своих цифровых целей.</p>
            </div>
            <div className="grid grid-cols-2 max-w-300 mx-auto my-40 gap-10">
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


<div className='bg-gradient-to-r from-black/90 via-indigo-900 to-blue-900 p-6 rounded-lg'>
                     <Example
                     image="/feature/telefon.png"
                     />
                     <p className='text-white/40 mt-20'>Разработка приложений</p>
                     <h2 className='text-white text-4xl'>Мобильные приложения</h2>
                     </div> 



<div className='bg-gradient-to-r from-black/90 via-indigo-900 to-blue-900 p-6 rounded-lg'>
                     <Example
                     image="/feature/webdev-seo-krasndar.jpg"
                     />
                     <p className='text-white/40 mt-20'>Веб-Дизайн</p>
                     <h2 className='text-white text-4xl'>Сайт для маркетинга</h2>
                     </div> 

                     </div>
        </div>
    );
}