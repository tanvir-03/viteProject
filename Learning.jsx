const Learning = () => {
    let marks = 90;
    const city = ["Dhaka", "Ctg", "Rajshahi", "Khulna"];
    let loginStatus = true;
    return (
        <div>

            {/* inline css */}

            <h1 style={
                {
                    color: 'red',
                }
            }>Learning Part</h1>

            {/* javascript  */}
            {/* inline if else */}

            {marks > 79 ? <h2>Brilliant Result</h2> : <h2>Average Result</h2>}

            {/* immdediately invoked function */}

            {(()=>{
                return "I am immediately invoked function";
            })()}

            {(()=>{
                if(marks > 79) return <h2>A+</h2>
                else if(marks > 69) return <h2>A</h2>
                else return <h2>F</h2>
            })()}

            {/* loop */}
            <ol>
                
                {
                    city.map((item,idx)=>{
                        return <li key={idx.toString()}> {item} </li>
                    })
                }

            </ol>
            
            {(()=>{
                if(loginStatus==true) return <button>Logout</button>
                else return <button>Login</button>
            })()}
                

        </div>
    );
};

export default Learning;