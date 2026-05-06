// Write your code here
const tipCalculator= document.querySelector('.tip-calculator')
const SelectTotal = document.querySelector('.amount_total span')
const SelectTipPerPerson = document.querySelector('.tip_per_person span')

console.log('loaded')

const data ={
    bill : 0,
    tip:0,
    person:1
}

tipCalculator.addEventListener('change', (e) => {
 
    if(validateInput(e.target.value)){
        e.target.classList.remove('err');

        data[e.target.name] = parseFloat(e.target.value);
        const tip = (data.bill * data.tip) /100;
        let total = data.bill + tip
        total = total / data.person
        total = total.toFixed(2)
        SelectTotal.textContent = total;
        let tip_per_person = tip / data.person;
        tip_per_person = tip_per_person.toFixed(2);
        SelectTipPerPerson.textContent = tip_per_person

        console.log(e.target.name)
    }else{
        e.classList.add('err')
    }
})

const validateInput =input =>{
    return (/^\d+$/).test(input)
}