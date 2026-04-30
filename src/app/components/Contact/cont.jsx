export const Cont = ()=>{

    return(
        <div>

        <div className="grid grid-cols-2 max-w-300 mx-auto gap-15">

        <div className=" bg-[rgba(255,255,255,0.06)]
  backdrop-blur-xl
  border border-[rgba(255,255,255,0.1)]
  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  p-10 mb-70
  rounded-4xl">
    <h4 className="text-white text-3xl font-bold mb-7">Отправьте нам Сообщение</h4>
            <form>
                <div>
               <label htmlFor="name" className="text-white/40 ">Ваше Имя <br /></label>
               <input type="text" id="name" placeholder="Джеки чан" className="w-100 px-7 py-4 text-start rounded-lg border-2 border-white/30 text-white/40 mt-3 mb-5"/>
                </div>

                <div>
                    <label className="text-white/40" htmlFor="email" id="email">
                        Ваш email <br />
                    </label>
                    <input type="email" placeholder="djekichan777@gmail.com" className="w-100 px-7 py-4 text-start rounded-lg border-2 border-white/30 text-white/40 mt-3 mb-5"/>
                </div>

                <div>
                    <label className="text-white/40" htmlFor="message" id="message">Сообщение <br /></label>
                    <textarea name="message" rows={5} placeholder="Опишите вашу задачу чтобы вы хотели и как вам было бы удобно чтобы мы  написали" id="" className="w-100 px-7 py-4 text-start rounded-lg border-2 border-white/30 text-white/40 mt-3"></textarea>
                </div>
                 <button className='p-5 bg-white/5 border border-white/20 m-6 rounded-lg text-white font-bold backdrop-blur-3xl 
            shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)] transform transition duration-500 hover:bg-blue-400 hover:scale-x-105 ml-0 mt-10 mb-2
            '>Отправить сообщение</button>
            </form>

        </div>
        <div>
        <h4 className="text-white text-3xl font-bold mb-10 mt-4">Свяжитесь с нами</h4>
         <p className="text-white/40 text-[20px]">Если у вас есть вопросы о наших услугах, ценах или о чем-либо еще, наша команда готова ответить на все ваши вопросы.</p>
       
       <div className=" bg-[rgba(255,255,255,0.02)]
  backdrop-blur-xl
  border border-[rgba(255,255,255,0.1)]
  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  p-6 mb-10 mt-5 ml-0
  rounded-2xl">
        <h4 className="text-white text-[24px] mb-2 font-bold">Email</h4>
        <p className="text-white/40 font-bold">muhliev947@gmail.com</p>
       </div>
    
       <div className=" bg-[rgba(255,255,255,0.02)]
  backdrop-blur-xl
  border border-[rgba(255,255,255,0.1)]
  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  p-6 mb-10 mt-5 ml-0
  rounded-2xl">
        <h4 className="text-white text-[24px] mb-2 font-bold">Телефон</h4>
        <p className="text-white/40 font-bold">8928-092-22-50</p>
       </div>

          <div className=" bg-[rgba(255,255,255,0.02)]
  backdrop-blur-xl
  border border-[rgba(255,255,255,0.1)]
  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  p-6 mb-10 mt-5 ml-0
  rounded-2xl">
        <h4 className="text-white text-[24px] mb-2 font-bold">Офис</h4>
        <p className="text-white/40 font-bold">Горчханова 12 <br /> Ростов <br /> Россия</p>
       </div>

          <div className=" bg-[rgba(255,255,255,0.02)]
  backdrop-blur-xl
  border border-[rgba(255,255,255,0.1)]
  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  p-6 mb-10 mt-5 ml-0
  rounded-2xl">
        <h4 className="text-white text-[24px] mb-2 font-bold">Время работы компании</h4>
        <div className="grid grid-cols-2 gap-25">
          <div className="grid grid-rows-3 gap-3">
        <p className="text-white/40 font-bold">Понедельник-Пятница</p>
        <p className="text-white/40 font-bold">Суббота</p>
        <p className="text-white/40 font-bold">Воскресенье</p>
        </div>
        <div className="grid grid-rows-3 gap-3">
        <p className="text-white/40 font-bold">с 09:00 утра - 18:00 вечера</p>
        <p className="text-white/40 font-bold">с 10:00 утра - 16:00 вечера</p>
        <p className="text-white/40 font-bold">Не работаем</p>
        </div>
          </div>
       </div>
        </div>

        </div>
           <h2 className="text-white text-3xl text-center mt-20 mb-10">Другие пути связаться с нами</h2>
        <div className="max-w-300 mx-auto grid grid-cols-3 gap-10 mb-10">
            <div className="
  bg-[rgba(255,255,255,0.06)]
  backdrop-blur-xl
  border border-[rgba(255,255,255,0.1)]
  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  rounded-lg py-8 text-center
">
                    <div className="w-15 bg-gray-700 rounded-full p-8  shadow-[0_8px_32px_rgba(200,200,200,255.2),inset_0_1px_0_rgba(0,0,225,0.09)] mx-auto"></div>
                    <h3 className="text-white font-bold text-2xl mt-6">Запланируйте звонок</h3>
                    <p className="text-white/40 font-bold mt-4">Запишитесь на бесплатную 30-минутную консультацию, чтобы обсудить ваш проект</p>
            </div>


  <div className="
  bg-[rgba(255,255,255,0.06)]
  backdrop-blur-xl
  border border-[rgba(255,255,255,0.1)]
  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  rounded-lg py-8 text-center
">
                    <div className="w-15 bg-gray-700 rounded-full p-8  shadow-[0_8px_32px_rgba(200,200,200,255.2),inset_0_1px_0_rgba(0,0,225,0.09)] mx-auto"></div>
                    <h3 className="text-white font-bold text-2xl mt-6">Онлайн-чат
</h3>
                    <p className="text-white/40 font-bold mt-4">Общайтесь с нашей командой в режиме реального времени в рабочее время</p>
            </div>     


              <div className="
  bg-[rgba(255,255,255,0.06)]
  backdrop-blur-xl
  border border-[rgba(255,255,255,0.1)]
  shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  rounded-lg py-8 text-center
">
                    <div className="w-15 bg-gray-700 rounded-full p-8  shadow-[0_8px_32px_rgba(200,200,200,255.2),inset_0_1px_0_rgba(0,0,225,0.09)] mx-auto"></div>
                    <h3 className="text-white font-bold text-2xl mt-6">Социальные сети</h3>
                    <p className="text-white/40 font-bold mt-4">Подпишитесь на нас и отправьте личное сообщение в LinkedIn, Twitter или Instagram</p>
            </div>  
             </div>
            </div>

    )
}