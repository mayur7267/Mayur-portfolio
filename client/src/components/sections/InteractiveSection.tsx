import { Card } from "@/components/ui/card";
import { SplineScene } from "@/components/ui/spline";
import { Spotlight } from "@/components/ui/spotlight";

export function InteractiveSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-black relative overflow-hidden">
      {/* Background Spotlight */}
      <Spotlight
        className="-top-40 right-0 md:right-60 md:-top-20"
        fill="white"
      />

      <div className="container relative z-10">
        <Card className="w-full bg-black/[0.96] border-slate-700 relative overflow-hidden">
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="white"
          />

          <div className="flex flex-col md:flex-row h-full min-h-[500px]">
            {/* Left content */}
            <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 mb-4">
                Interactive 3D
              </h2>
              <p className="mt-4 text-neutral-300 max-w-lg">
                Bring your UI to life with beautiful 3D scenes. Create immersive experiences 
                that capture attention and enhance your design. Hover over the 3D model to interact with it.
              </p>
              <div className="mt-8">
                <p className="text-sm text-neutral-400 mb-2">
                  To add your own 3D scene:
                </p>
                <ol className="text-sm text-neutral-300 space-y-2 list-decimal list-inside">
                  <li>Create a 3D model on Spline.design</li>
                  <li>Get your scene URL</li>
                  <li>Replace the scene URL in the SplineScene component</li>
                </ol>
              </div>
            </div>

            {/* Right content - 3D Scene */}
            <div className="flex-1 relative min-h-[500px] md:min-h-auto">
              {/* Uncomment to add Spline 3D scene
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
              */}
              
              {/* Placeholder for 3D scene */}
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎨</div>
                  <p className="text-slate-400">
                    3D Scene Placeholder
                  </p>
                  <p className="text-sm text-slate-500 mt-2">
                    Add your Spline scene URL to enable 3D visualization
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
