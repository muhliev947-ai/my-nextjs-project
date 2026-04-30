import { Nav } from "@/app/components/Home/nav";
import {Head} from "@/app/components/Home/Head";
import {Feature} from "@/app/components/Home/feature";
import { Process } from "@/app/components/Home/process";
import { Choose } from "@/app/components/Home/choose";
import { Ready } from "@/app/components/Home/ready";
import { Footer } from "@/app/components/Home/footer";
import { Card } from "../components/Home/Glasscard";

export default function Homeh(){
    
    
    return(
        <div className="mt-20">
    <Head/>
    <Card/>
    <Feature/>
    <Process/>
    <Choose/>
    <Ready/>
        </div>
    );
}