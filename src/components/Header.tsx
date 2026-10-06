export default function Header () {
    return (

        /* First Header */

        <section 
            className="
                h-[58px]
                w-[1038.45px]

                flex
                items-center
                justify-around

        ">

            {/* Title */}

            <div className="
                h-[58px]
                w-[353px]
            ">
                <p 
                    className="
                        h-[37px]
                        w-[157px]

                        font-bold

                        text-[30px]
                        text-[#FFFFFF]
                ">
                    Dashboard
                </p>
                <p 
                    className="
                        h-[16px]
                        w-[351px]

                        text-[13px]
                        text-[#5B5A99]

                        font-normal

                        pl-[2px]
                ">
                    With all of the styling tool options available in today market
                </p>
            </div>

            {/* Combine */}
            
            <div className="
                flex 
                gap-[25px]
            ">

                {/* Magnifier Icn */}

                <button
                    className="
                        h-[31px]
                        w-[31px]
                ">     
                    <img src="./src/assets/Magnifiericn@2x.png" alt="" />           
                </button>

                {/* Menu Icn */}

                <button
                    className="
                        h-[31px]
                        w-[31px]
                ">
                    <img src="./src/assets/Menuicn@2x.png" alt="" />
                </button>

                {/* Notif Badge */}

                <button 
                    className="
                        h-[28px]
                        w-[48px]

                        flex
                        items-center
                        justify-evenly

                        rounded-[14px]
                        
                        bg-gradient-to-l from-[#C438EF] to-[#FF409A]

                        shadow-[0px_4px_31px_#BA1358]

                ">
                    <img src="./src/assets/BellIcn@2x.png" alt="" height={4} width={12} />

                    <p 
                        className="
                            text-[12px]
                            text-[#FFFFFF]
                            text-center

                            font-medium
                    ">
                        15
                    </p>

                </button>

                {/* Group 42 */}

                <button 
                    className="
                        h-[28px]
                        w-[139.45px]

                        flex
                        gap-[10px]
                        items-center
                        
                ">

                    <img src="./src/assets/Face.png" alt="" height={28} width={28} />

                    <p 
                        className="
                            w-[86px]
                            h-[16px]

                            text-[13px]
                            text-center
                            [-webkit-text-stroke:1px_#5B5A99]
                    ">
                        Pixelz Warrios
                    </p>

                    <img src="./src/assets/DownArrow@2x.png" alt="" height={5.9} width={10}
                        className="
                            object-cover
                    "/>

                </button>

            </div>

        </section>
    )
}