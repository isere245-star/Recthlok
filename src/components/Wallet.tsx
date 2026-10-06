export default function Wallet () {
    return (

        /* Wallet section */

        <section 
            className="
                h-[116px]
                w-[862px]

        ">

            {/* Wallet Title */}

            <p 
                className="
                    h-[15px]
                    w-[57px]

                    tracking-[2px]
                    text-[12px]
                    text-[#B1AFCD]

                    pl-[12px]
            ">
                WALLETS
            </p>

            <div 
                className="

                    relative
                    h-[101px]
                    
                    flex
            ">

                {/* Glow */}

                <div 
                className="
                    h-[69px]
                    w-[176px]

                    rounded-[5px]
                    
                    bg-[linear-gradient(80deg,rgba(64,221,255,1)_0%,rgba(11,152,197,0)_100%)]
                    opacity-50
                    blur-[40px]

                    absolute
                    bottom-0
                ">

                </div>

                {/* Bitcoins */}

                <div 
                    className="
                        h-[74px]
                        w-[190px]

                        ml-[12px]
                        mt-[21px]

                        rounded-[10px]

                        bg-[linear-gradient(90deg,#40DDFF_0%,#14BAE3_19%,#13B1E6_69%,#11AADF_82%,#0B98C5_100%)]

                        flex
                        items-center
                        justify-evenly

                        
                ">
                    
                    <img src="./src/assets/Bitcoin.png" alt=""
                        className="

                    "/>
                    

                    <div 
                        className="
                            flex
                            flex-col
                            items-center
                            gap-[10px]
                            
                    ">
                        
                        <div
                            className="

                            flex
                            gap-[12px]
                            items-center

                        ">
                            
                            <p 
                                className="
                                    h-[21px]
                                    w-[52px]

                                    text-[17px]
                                    text-[#FFFFFF]

                                    font-medium
                            ">
                                1.96781
                            </p>
                            
                            <p 
                                className="
                                    h-[15px]
                                    w-[25px]

                                    text-[12px]
                                    text-[#FFFFFF]
                                    opacity-50

                                    font-bold
                            ">
                                BTC
                            </p>

                        </div>
                            
                        {/* +12.5 % */}

                        <div 
                            className="
                                flex
                                items-center
                                gap-[19px]
                        ">

                            <img src="./src/assets/Line Graph.png" alt="" />

                            <div 
                                className="
                                    flex
                                    items-center
                                    gap-[7px]
                            ">

                                <img src="./src/assets/Combined Shape.png" alt="" />

                                <p 
                                    className="
                                        h-[13px]
                                        w-[52px]

                                        text-[11px]
                                        text-[#FFFFFF]
                                        [-webkit-text-stroke:0.2px_#979797]
                                ">
                                    +12.5 %
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* ETH */}

                <div 
                    className="
                        h-[74px]
                        w-[190px]

                        rounded-[10px]

                        ml-[12px]
                        mt-[21px]

                        border
                        border-[#312F62]

                        flex
                        items-center
                        justify-evenly

                ">

                    <img src="./src/assets/ETH.png" alt=""
                        className="
                        
                    "/>

                    <div 
                        className="
                            flex
                            flex-col
                            items-center
                            gap-[10px]
                    ">

                        <div 
                            className="
                                flex
                                gap-[12px]
                                items-center
                        ">

                            <p 
                                className="
                                    h-[20px]
                                    w-[52px]

                                    text-[17px]
                                    text-[#FFFFFF]

                                    opacity-70
                            ">
                                22.234
                            </p>

                            <p 
                                className="
                                    h-[15px]
                                    w-[25px]

                                    text-[12px]
                                    text-[#FFFFFF]
                                    opacity-20

                                    font-bold
                            ">
                                ETH
                            </p>
                        
                        </div>

                        {/* -5.23 %*/}

                        <div 
                            className="
                                flex
                                items-center
                                gap-[19px]
                                
                        ">

                            <img src="./src/assets/Graph Line.png" alt="" height={13} width={50} />

                            <div 
                                className="
                                    flex
                                    items-center
                                    gap-[7px]
                                    
                            ">

                                <img src="./src/assets/Combined Shape (1).png" alt="" />

                                <p 
                                    className="
                                        h-[13px]

                                        text-[11px]
                                        text-[#E3507A]
                                        [-webkit-text-stroke:0.2px_#979797]
                                        
                                ">
                                    -5.23 %

                                </p>

                            </div>
                        
                        </div>
                    
                    </div>

                </div>

            </div>
            

            

        </section>
    )
}