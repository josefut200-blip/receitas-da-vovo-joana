import {Component,Suspense} from 'react';
import {Canvas} from '@react-three/fiber';
import {Center,ContactShadows,Environment,OrbitControls,Resize,useGLTF} from '@react-three/drei';
class SceneBoundary extends Component{
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?this.props.fallback:this.props.children;}
}
function Product({url}){
  const asset=useGLTF(url);
  return <Resize><Center bottom><primitive object={asset.scene}/></Center></Resize>;
}
export default function Stage(props){
  const poster=<img className="product-photo" src={props.poster} alt="Foto do prato"/>;
  return <SceneBoundary fallback={poster}><div className="product-stage"><Canvas frameloop="demand" fallback={poster} dpr={[1,1.5]} camera={{position:[2,1.5,3],fov:39}}>
    <ambientLight intensity={.5}/><directionalLight position={[2,4,3]} intensity={2}/>
    <Suspense fallback={null}>
      <Environment files={(process.env.NEXT_PUBLIC_JOANA_BASE_PATH || '')+'/luz-estudio.hdr'}/><Product url={props.url}/>
      <ContactShadows frames={1} resolution={256} opacity={.5} blur={2.5}/>
    </Suspense>
    <OrbitControls enablePan={false} enableDamping minDistance={1.4} maxDistance={6} target={[0,.35,0]}/>
  </Canvas></div></SceneBoundary>;
}
