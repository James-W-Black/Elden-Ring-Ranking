import './App.css'
import ancestral from "./assets/eldenring/ancestral.png";
import astel from "./assets/eldenring/astel.png";
import firegiant from "./assets/eldenring/firegiant.png";
import fortisax from "./assets/eldenring/fortisax.png";
import godfrey from "./assets/eldenring/godfrey.png";
import godrick from "./assets/eldenring/godrick.png";
import malenia from "./assets/eldenring/malenia.png";
import maliketh from "./assets/eldenring/maliketh.png";
import mohg from "./assets/eldenring/mohg.png";
import morgott from "./assets/eldenring/morgott.png";
import placidusax from "./assets/eldenring/placidusax.png";
import radagon from "./assets/eldenring/radagon.png";
import rahdan from "./assets/eldenring/rahdan.png";
import renalla from "./assets/eldenring/renalla.png";
import rykard from "./assets/eldenring/rykard.png";
import { useState, useRef } from "react";
import Draggable from "react-draggable";
import React from "react";


type boss = {
    id: number;
    image: string;
    tier:number | null;
}

const bosses: boss[] = [
    { id: 1, image: ancestral,tier:null },
    { id: 2, image: astel,tier:null },
    { id: 3, image: firegiant,tier:null },
    { id: 4, image: fortisax,tier:null },
    { id: 5, image: godfrey,tier:null },
    { id: 6, image: godrick,tier:null },
    { id: 7, image: malenia ,tier:null},
    { id: 8, image: maliketh,tier:null },
    { id: 9, image: mohg,tier:null },
    { id: 10, image: morgott,tier:null },
    { id: 11, image: placidusax ,tier:null},
    { id: 12, image: radagon,tier:null },
    { id: 13, image: rahdan,tier:null },
    { id: 14, image: renalla,tier:null },
    { id: 15, image: rykard,tier:null }
]

type tierList = { id: number, color: string }
const mylist: tierList[] = 
[{ id: 1, color: "#969301" }, { id: 2, color: "#3AC700" }, { id: 3, color: "#E3E000" }, { id: 4, color: "#c59100" }, { id: 5, color: "#e36600" }, { id: 6, color: "#f03000" }]


export default function App() {

    const [ranking, setRanking] = useState(bosses);
    const dragRef = useRef<HTMLImageElement>(null);
    const refs = useRef<Record<number, React.RefObject<HTMLDivElement | null>>>({});
    const tierRefs = useRef<Record<number, React.RefObject<HTMLDivElement | null>>>({});

    const handleStop = (e: MouseEvent, bossId: number) => {
    const x = e.clientX;
    const y = e.clientY;

    let droppedTier: number | null = null;

    Object.entries(tierRefs.current).forEach(([tierId, ref]) => {
        const element = ref.current;
        if (!element) return;

        const rect = element.getBoundingClientRect();

        if (
        x >= rect.left &&
        x <= rect.right &&
        y >= rect.top &&
        y <= rect.bottom
        ) {
        droppedTier = Number(tierId); // convert string → number
        }
    });

    if (droppedTier !== null) {
        setRanking((prev) =>
        prev.map((boss) =>
            boss.id === bossId ? { ...boss, tier: droppedTier } : boss
        )
        );
    }
    };


    return (
        <div className="eldenRoot">

            <h1>Elden Ring Ranking</h1>
            <h2>Rank the rememberance bosses</h2>

            <div className="eldengridContainer">

                <div className="tierList">
                    {mylist.map(item => {

                    if (!tierRefs.current[item.id]) {
                        tierRefs.current[item.id] = React.createRef<HTMLDivElement>();
                    }

                    const nodeTierRef = tierRefs.current[item.id];

                    return(
                        <div className="tierRow" key={item.id} >
                            <div className="tierLabel" style={{ background: item.color }}>{item.id}</div>
                            <div className="tierArea" ref={nodeTierRef}>

                                {ranking.filter((boss)=>boss.tier===item.id).map((boss)=>(
                                <img key={boss.id}
                                className="griditemsInTier"
                                src={boss.image}
                                draggable={false}
                                    />
                                    
                                    ))}
                            </div>
                        </div>);

                })}
                </div>

                <div className="rankingGrid">


                    {ranking.filter(item=>item.tier===null).map(item => {
                    // Create a ref for this item if it doesn't exist
                    if (!refs.current[item.id]) {
                        refs.current[item.id] = React.createRef<HTMLDivElement>();
                    }

                    const nodeRef = refs.current[item.id];

                    return (
                        <div className="slot" key={item.id}>
                        <Draggable nodeRef={nodeRef} onStop={(e) => handleStop(e as MouseEvent, item.id)} >
                            <div className="imageWrapper" ref={nodeRef} >
                            <img
                                className="griditems"
                                src={item.image}
                                draggable={false}
                            />
                            </div>
                        </Draggable>
                        </div>
                    );
                    })}
                </div>

            </div>

        </div>

    )
}