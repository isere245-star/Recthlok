export default function Sidebar (){

    return (

        /* First Section of sidebar*/

        <section
            className="
                h-[1024px]
                w-[300px]

                bg-[linear-gradient(0deg,_rgba(38,34,80,0.65)_0%,_rgba(27,25,66,0.85)_57%,_#17163B_100%)]
                
                flex
                flex-col

                
            ">

                {/* Logo */}

                <div
                    className="
                        h-[28px]
                        w-[85px]
                        
                        mt-[70px]
                        ml-[60px]
                        
                        flex
                        items-center
                    ">
                        
                        <img src="./src/assets/Logo@3x.png" alt=""  width={47} height={28}

                            className="
                                object-cover

                                mt-[9px]
                                mb-[0px]
                            "
                        />
                       

                        <p 
                            className="
                                h-[28px]
                                w-[47px]

                                bg-[linear-gradient(90deg,rgba(255,255,255,1),rgba(255,255,255,0.46))]
                                bg-clip-text

                                text-transparent
                                text-lg
                                
                                font-aguafina
                                font-normal
                        ">
                            Recehtok
                        </p>
                </div>

                {/* Sidebar Menu */}

                <div 
                    className="
                        h-[306px]
                        w-[201px]

                        mt-[239px]
                        ml-[60px]

                        flex
                        flex-col
                        justify-evenly

                        font-aguafina
                        

                    ">
                        {/* Dashboard */}

                        <button 
                            className="
                                h-[27px]
                                w-[128px]

                                flex
                                items-center
                                gap-7

                                text-sm
                                text-[#6F6C99]
                                focus:text-[#53B9EA]
                                [paint-order:stroke_fill]
                                [-webkit-text-stroke:#979797]

                                group
                        ">

                            <img src="./src/assets/ActiveStateMark.png" alt="" width={27} height={27}

                                className="
                                    hidden
                                    group-focus:block

                                    absolute
                                    left-0
                            "/>

                            <img src="./src/assets/Dashboard@2x.png" alt="" width={27} height={27}/>
                            
                            <p>
                                Dashboard
                            </p>

                        </button>
                        
                        {/* Wallet */}

                        <button
                            className="
                                h-[27px]
                                w-[95px]

                                flex
                                items-center
                                gap-7

                                text-sm
                                text-[#6F6C99]
                                focus:text-[#53B9EA]
                                [paint-order:stroke_fill]
                                [-webkit-text-stroke:#979797]

                                group
                        ">

                            <img src="./src/assets/ActiveStateMark.png" alt="" width={27} height={27}

                                className="
                                    hidden
                                    group-focus:block

                                    absolute
                                    left-0
                            "/>

                            <img src="./src/assets/Wallet@2x.png" alt="" width={27} height={27}/>
                            <p>
                                Wallet
                            </p>

                        </button>
                        
                        {/* Message */}

                        <button
                            className="
                                h-[27px]
                                w-[201px]

                                flex
                                items-center
                                gap-7

                                text-sm
                                text-[#6F6C99]
                                focus:text-[#53B9EA]
                                [paint-order:stroke_fill]
                                [-webkit-text-stroke:#979797]

                                group
                        ">

                            <img src="./src/assets/ActiveStateMark.png" alt="" width={27} height={27}

                                className="
                                    hidden
                                    group-focus:block

                                    absolute
                                    left-0
                            "/>

                            <img src="./src/assets/Message@2x.png" alt="" width={27} height={27}/>
                            <p>
                                Message
                            </p>
                            <img src="./src/assets/NotifeMark.png" alt="" width={27} height={27}/>

                        </button>

                        {/* Trade */}

                        <button
                            className="
                                h-[27px]
                                w-[91px]

                                flex
                                items-center
                                gap-7

                                text-sm
                                text-[#6F6C99]
                                focus:text-[#53B9EA]
                                [paint-order:stroke_fill]
                                [-webkit-text-stroke:#979797]

                                group
                        ">

                            <img src="./src/assets/ActiveStateMark.png" alt="" width={27} height={27}

                                className="
                                    hidden
                                    group-focus:block

                                    absolute
                                    left-0
                            "/>

                            <img src="./src/assets/Trade@2x.png" alt="" width={27} height={27}/>
                            <p>
                                Trade
                            </p>

                        </button>

                        {/* Account Setting */}

                        <button
                            className="
                                h-[27px]
                                w-[158px]

                                flex
                                items-center
                                gap-7

                                text-sm
                                text-[#6F6C99]
                                focus:text-[#53B9EA]
                                [paint-order:stroke_fill]
                                [-webkit-text-stroke:#979797]

                                group
                        ">

                            <img src="./src/assets/ActiveStateMark.png" alt="" width={27} height={27}

                                className="
                                    hidden
                                    group-focus:block

                                    absolute
                                    left-0
                            "/>

                            <img src="./src/assets/Account@2x.png" alt="" width={27} height={27}/>
                            <p>
                                Account Setting
                            </p>

                        </button>

                </div>

                {/* Collapse Icon */}

                <button className="
                        absolute
                        ml-[250px]
                        mt-[930px]
                ">
                    <img src="./src/assets/CollapseIcon@2x.png" alt="" height={42} width={50}
                    />
                </button>

        </section>
    )
}