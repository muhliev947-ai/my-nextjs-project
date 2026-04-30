export const Story=()=>{
    return(
        <div>
            <div className="text-center max-w-300 mx-auto">
                <h2 className="text-white text-5xl font-bold text-center">О компании Vertex</h2>
                <p className="text-white/40 text-2xl font-bold m-5 mb-10">Мы — команда увлеченных дизайнеров, разработчиков и стратегов, стремящихся создавать цифровые решения, которые приносят реальные бизнес-результаты.</p>
            </div>

            <div className="max-w-300 mx-auto grid grid-cols-2">
                <div>
                  <h4 className="text-white text-3xl font-bold text-center">Наша история</h4>
                 <p className="text-white/40 font-bold m-5 mb-10" >
Компания Vertex, основанна, возникла из простой веры: бизнес заслуживает цифровых продуктов, столь же амбициозных, как и его цели. Мы начинали с небольшой команды из трех человек и стремления бросить вызов существующему положению дел, основанному на стандартных, шаблонных веб-решениях.</p>
<p className="text-white/40 font-bold m-5 mb-10">Сегодня мы выросли в агентство полного цикла, но наша основная миссия остается неизменной: создавать высококачественные, индивидуальные решения, которые приносят измеримые результаты нашим клиентам.</p>
                </div>

                <div>

                </div>
            </div>

            <div className="max-w-300 grid grid-cols-2 mx-auto mt-20 gap-10">
                <div className="bg-gray-900 backdrop-blur-3xl border border-white/40 p-6 rounded-3xl ">
                  <h3 className="text-white font-bold text-2xl mb-5">Наша задача</h3>
                  <p className="text-white/40 font-bold ">Предоставлять компаниям цифровые продукты, которые не только красиво выглядят, но и приносят ощутимые результаты. Мы верим в дизайн, основанный на данных, стратегическое мышление и неустанное стремление к совершенству.</p>
                </div>

                <div className="bg-gray-900 backdrop-blur-3xl border border-white/40 p-6 rounded-3xl  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <h3 className="text-white font-bold text-2xl mb-5">Наши ценности</h3>
                  <ol className="text-white/40 font-bold grid gap-4 ml-2">
                    <li>Превосходство в мастерстве</li>
                    <li>Успех клиента превыше всего</li>
                    <li>Инновации и креативность</li>
                    <li>Прозрачность и честность</li>
                  </ol>
                </div>
            </div>
        </div>
    )
}