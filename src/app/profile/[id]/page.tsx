export default async function UserProfile({ params }: { params: Promise<{ id: string }> }) {
    
    const { id } = await params;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white p-4">
            
          
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-3xl shadow-2xl flex flex-col items-center max-w-lg w-full">
                
               
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight bg-linear-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                        User Profile
                    </h1>
                    <div className="h-1 w-12 bg-blue-500 mx-auto mt-2 rounded-full"></div>
                </div>

                
                <div className="bg-black/40 border border-white/5 p-6 rounded-2xl w-full flex flex-col items-center gap-4">
                    <p className="text-gray-400 text-sm uppercase tracking-[0.2em] font-medium">
                        Dynamic Identifier
                    </p>
                    
                    <div className="flex items-center gap-3">
                        <span className="text-2xl font-light text-gray-300">ID:</span>
                        <span className="px-4 py-2 rounded-xl bg-linear-to-br from-orange-400 to-orange-600 text-white font-mono font-bold text-xl shadow-lg shadow-orange-500/20">
                            {id}
                        </span>
                    </div>
                </div>

                
                <p className="mt-10 text-gray-500 text-xs text-center leading-relaxed">
                    This is a dynamic route generated for <br/> 
                    <span className="text-blue-400/60 font-medium">Account Security Level 02</span>
                </p>
            </div>

            
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-[120px]"></div>
            </div>
        </div>
    );
}