import '../../../style/glasscard.css';
export const Card=()=>{

    return(
        <div className='mb-30'>
        <div className='text-center mb-10'>
            <h2 className='text-white font-bold text-6xl'>Our Services</h2>
            <p className='text-white/40 text-2xl mb-5.5'>Comprehensive digital solutions tailored to your business needs</p>
            </div>
            <div className="grid grid-cols-4 gap-4 max-w-300 mx-auto text-white/40">

                <div className="bg-white/5 backdrop-blur-xl p-6 m-5 rounded-2xl border border-white/10
                shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
                ">
                  <img src='/glassCardicon/free-icon-ux-design-7317912.png'/>
                   <h4 className="text-white font-bold text-2xl mb-2">UI/UX Дизайн</h4>
                    <p>ориентированный на пользователя, <br />
                     создающий запоминающиеся <br />
                      впечатления и повышающий <br />
                       вовлеченность</p>
                </div>

                <div className="bg-white/5 p-6 border border-white/10 backdrop-blur-xl
                rounded-2xl m-5 shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
                ">
                    <img src="/glassCardicon/free-icon-web-development-7330671.png" alt="" />
                <h4 className="text-white font-bold text-2xl mb-2">Разработка</h4>
                <p className="text-[14px]">Чистый, масштабируемый код, созданный <br />
                 с использованием современных фреймворков <br />
                  и лучших практик</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 m-5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <img src="/glassCardicon/free-icon-microsoft-5968911.png" alt="" />
                   <h4 className="text-white font-bold text-2xl mb-2">Брендинг</h4>
                    <p>Стратегическая фирменная идентичность, <br />
                     которая находит отклик у вашей целевой <br />
                      аудитории</p>
                </div>

                <div className="border border-white/10 bg-white/5 backdrop-blur-xl p-6 m-5 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]">
                    <img src="/glassCardicon/free-icon-statistics-4790685.png" alt="" />
                   <h4 className="text-white font-bold text-2xl mb-2">Маркетинг</h4>
                    <p>Кампании, основанные на данных, <br />
                     которые максимизируют рентабельность инвестиций <br />
                      и ускоряют рост</p>
                </div>
            </div>
        </div>
    );
}