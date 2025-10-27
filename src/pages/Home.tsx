import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../app/store'
import { increment, decrement, reset } from '../features/counterSlice'


function Home() {
    const count = useSelector((state: RootState) => state.counter.value)
    const dispatch: AppDispatch = useDispatch()

    return (
        <div>
            <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-800">
                <h1 className="text-4xl font-bold mb-6">Счётчик: {count}</h1>
                <div className="flex gap-4">
                    <button
                        onClick={() => dispatch(decrement())}
                        className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                        -
                    </button>
                    <button
                        onClick={() => dispatch(reset())}
                        className="px-6 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
                    >
                        0
                    </button>
                    <button
                        onClick={() => dispatch(increment())}
                        className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Home
