import Link from 'next/link';
 
export default async function NotFound() {

  return (

            <div className="min-h-screen flex items-center justify-center">
                <div className="text-black bg-white bg-opacity-80 p-8 rounded-lg shadow-md max-w-md w-full text-center">
              
                <h2>Not Found</h2>
                 <p>Go back to <Link className="text-blue-500" href="/">home.</Link> </p>
                </div>
            </div>

  )
}