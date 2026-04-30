import './Example';
export const Choose=()=>{
    return(
        <div className='text-center'>
            <h2 className='text-white font-bold text-4xl mt-10'>Почему выбирают нас</h2>
            <div className='max-w-300 grid grid-cols-3 mx-auto mt-20 gap-15'>

<div className='border border-white/40 p-6 rounded-lg bg-white/5 backdrop-blur-lg shadow-lg'>
                  <h3 className='text-white font-bold text-2xl mb-5'>Ориентация на результат</h3>
                  <p className='text-white/40 font-bold'>Мы ориентируемся на измеримые результаты, которые напрямую влияют на вашу прибыль и рост бизнеса.</p>
                </div>

<div className='border border-white/40 p-6 rounded-lg bg-white/5 backdrop-blur-lg shadow-lg'>     
            <h3 className='text-white font-bold text-2xl mb-12'>Быстрая реализация</h3>
                   <p className='text-white/40 font-bold'>Эффективные рабочие процессы и гибкие методологии гарантируют своевременный запуск вашего проекта.</p>
                </div>

<div className='border border-white/40 p-6 rounded-lg bg-white/5 backdrop-blur-lg shadow-lg'>
             <h3 className='text-white font-bold text-2xl mb-5'>Индивидуальный подход</h3>
                  <p className='text-white/40 font-bold'>Никаких шаблонов, никаких компромиссов. Каждое решение разрабатывается с учетом ваших уникальных потребностей.</p>
                </div>

            </div>
        </div>
    )
}