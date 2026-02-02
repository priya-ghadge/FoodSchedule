import React, {useState} from 'react'
import {differenceInCalendarDays, addDays } from 'date-fns'
import MealSchedule from './MealSchedule'
function GuestForm (){
    const [formData, setFormData] = useState({
        name: '',
        checkIn : '',
        checkOut: ''
    })
    const [mealData, setMealData] = useState([])

    function handleSetName (e){
        setFormData({...formData, name : e.currentTarget.value})
    }
    function handleSetCheckIn (e){
        setFormData({...formData, checkIn : e.currentTarget.value})
    }
    function handleSetCheckOut (e){
         setFormData({...formData, checkOut : e.currentTarget.value})
    }

    function handleAddMenu(){

        if(!formData.name || !formData.checkIn || !formData.checkOut){
            alert("enter details")
            // setIsValid(false)
            return
        }
    const gap = differenceInCalendarDays(new Date(formData.checkOut), new Date(formData.checkIn))
    const arr = Array.from ({length : gap+1},(_,i) => ({
        mealDate: addDays(formData.checkIn, i+1),
        userName: formData.name
    }))
    console.log(arr)
    setMealData((prev) => [...prev, ...arr])
    setFormData({name: '', checkIn:'', checkOut:''})
    }

    return (
        <div>
            <input type="text" value={formData.name} onChange= {handleSetName} placeholder="Enter the name"/>
            <input type="date" value={formData.checkIn} onChange= {handleSetCheckIn} placeholder="Enter the check In Date"/>
            <input type="date" value={formData.checkOut} onChange= {handleSetCheckOut} placeholder="Enter the check Out Date"/>
            <button onClick={handleAddMenu}>Add Menu</button>
            <MealSchedule mealData={mealData} />
        </div>
    )
}

export default  GuestForm