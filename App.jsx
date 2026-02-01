import { useState, useEffect } from 'react'
import './App.css'

// Date Functions
const formatDate = (date) => {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }
  return date.toLocaleDateString('en-US', options)
}

const daysBetween = (date1, date2) => {
  const oneDay = 24 * 60 * 60 * 1000
  const diffTime = Math.abs(date2 - date1)
  return Math.ceil(diffTime / oneDay)
}

const getDayName = (date) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[date.getDay()]
}

const calculateAge = (birthDate) => {
  const today = new Date()
  let years = today.getFullYear() - birthDate.getFullYear()
  let months = today.getMonth() - birthDate.getMonth()
  let days = today.getDate() - birthDate.getDate()

  if (days < 0) {
    months--
    days += 30
  }
  if (months < 0) {
    years--
    months += 12
  }

  return { years, months, days }
}

const addDaysToDate = (date, days) => {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}



// Math Functions
const calculate = (a, b, operation) => {
  switch (operation) {
    case 'add':
      return a + b
    case 'subtract':
      return a - b
    case 'multiply':
      return a * b
    case 'divide':
      if (b === 0) return 'Cannot divide by zero!'
      return Math.round((a / b) * 10000) / 10000
    case 'power':
      return Math.pow(a, b)
    case 'sqrt':
      if (a < 0) return 'Cannot calculate square root of negative number!'
      return Math.round(Math.sqrt(a) * 10000) / 10000
    default:
      return 'Invalid operation'
  }
}

const getRandomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const checkEvenOdd = (num) => {
  if (!Number.isInteger(num)) {
    return `${num} is a decimal number (not a whole number)`
  }
  return num % 2 === 0 ? `${num} is EVEN` : `${num} is ODD`
}

const isPrime = (num) => {
  if (num < 2) return false
  if (num === 2) return true
  if (num % 2 === 0) return false

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false
  }
  return true
}

const factorial = (num) => {
  if (num < 0) return 'Factorial not defined for negative numbers'
  if (num > 170) return 'Number too large to calculate'
  if (num === 0 || num === 1) return 1

  let result = 1
  for (let i = 2; i <= num; i++) {
    result *= i
  }
  return result
}

// ==================== COMPONENTS ====================

function GreetingCard() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleGreet = () => {
    if (name.trim() === '') {
      setMessage('⚠️ Please enter your name!')
      return
    }

    const hour = new Date().getHours()
    let greeting

    if (hour < 12) {
      greeting = '🌅 Good Morning'
    } else if (hour < 17) {
      greeting = '☀️ Good Afternoon'
    } else if (hour < 21) {
      greeting = '🌆 Good Evening'
    } else {
      greeting = '🌙 Good Night'
    }

    const formattedName = name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')

    setMessage(`${greeting}, ${formattedName}! Welcome to your dashboard.`)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleGreet()
  }

  return (
    <section className="card greeting-card">
      <h2>👋 Welcome</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button onClick={handleGreet}>Greet Me!</button>
      <p className={message ? 'result' : ''}>{message}</p>
    </section>
  )
}

function StringManipulator() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')

  const handleOperation = (operation) => {
    if (!input) {
      setResult('⚠️ Please enter some text!')
      return
    }

    switch (operation) {
      case 'uppercase':
        setResult(input.toUpperCase())
        break
      case 'lowercase':
        setResult(input.toLowerCase())
        break
      case 'reverse':
        setResult(input.split('').reverse().join(''))
        break
      case 'wordcount': {
        const words = input.trim().split(/\s+/).length
        const chars = input.length
        setResult(`Words: ${words} | Characters: ${chars}`)
        break
      }
      default:
        setResult('')
    }
  }

  return (
    <section className="card string-card-custom">
      <h2>✍️ String Manipulator</h2>
      <input
        type="text"
        placeholder="Enter text..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div className="string-btn-group">
        <button className="btn-upper" onClick={() => handleOperation('uppercase')}>
          UPPERCASE
        </button>
        <button className="btn-lower" onClick={() => handleOperation('lowercase')}>
          lowercase
        </button>
        <button className="btn-reverse" onClick={() => handleOperation('reverse')}>
          Reverse
        </button>
        <button className="btn-count" onClick={() => handleOperation('wordcount')}>
          Word Count
        </button>
      </div>
      <p className="string-result-custom">{result}</p>
    </section>
  )
}

function MathCalculator() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState('')

  const handleCalculation = (operation) => {
    const a = parseFloat(num1)
    const b = parseFloat(num2)

    if (operation === 'sqrt') {
      if (isNaN(a)) {
        setResult('⚠️ Please enter a number in the first field!')
        return
      }
      const res = calculate(a, 0, 'sqrt')
      setResult(`√${a} = ${res}`)
      return
    }

    if (isNaN(a) || isNaN(b)) {
      setResult('⚠️ Please enter valid numbers!')
      return
    }

    const res = calculate(a, b, operation)
    const symbols = {
      add: '+',
      subtract: '−',
      multiply: '×',
      divide: '÷',
      power: '^'
    }

    setResult(`${a} ${symbols[operation]} ${b} = ${res}`)
  }

  return (
    <section className="card calc-card">
      <h2>🧮 Math Calculator</h2>
      <div className="calc-inputs">
        <input
          type="number"
          placeholder="Number 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Number 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>
      <div className="btn-group">
        <button className="calc-btn" onClick={() => handleCalculation('add')}>+</button>
        <button className="calc-btn" onClick={() => handleCalculation('subtract')}>−</button>
        <button className="calc-btn" onClick={() => handleCalculation('multiply')}>×</button>
        <button className="calc-btn" onClick={() => handleCalculation('divide')}>÷</button>
        <button className="calc-btn" onClick={() => handleCalculation('power')}>^</button>
        <button className="calc-btn" onClick={() => handleCalculation('sqrt')}>√</button>
      </div>
      <p className="result">{result}</p>
    </section>
  )
}

function NumberUtilities() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')

  const handleOperation = (operation) => {
    if (operation === 'random') {
      const random = getRandomNumber(1, 100)
      setResult(`🎲 Random number: ${random}`)
      return
    }

    if (input === '') {
      setResult('⚠️ Please enter a number!')
      return
    }

    const num = parseFloat(input)
    let output

    switch (operation) {
      case 'evenodd':
        output = checkEvenOdd(num)
        break
      case 'prime':
        if (!Number.isInteger(num) || num < 0) {
          output = '⚠️ Please enter a positive whole number!'
        } else {
          output = isPrime(num)
            ? `✅ ${num} is a PRIME number!`
            : `❌ ${num} is NOT a prime number`
        }
        break
      case 'factorial':
        if (!Number.isInteger(num)) {
          output = '⚠️ Please enter a whole number!'
        } else {
          const fact = factorial(num)
          output = `${num}! = ${fact}`
        }
        break
      default:
        output = ''
    }

    setResult(output)
  }

  return (
    <section className="card number-card">
      <h2>🔢 Number Utilities</h2>
      <input
        type="number"
        placeholder="Enter a number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div className="btn-group">
        <button onClick={() => handleOperation('evenodd')}>Even/Odd</button>
        <button onClick={() => handleOperation('prime')}>Prime Check</button>
        <button onClick={() => handleOperation('factorial')}>Factorial</button>
        <button onClick={() => handleOperation('random')}>Random (1-100)</button>
      </div>
      <p className="result">{result}</p>
    </section>
  )
}

function TaskManager() {
  const [tasks, setTasks] = useState([])
  const [taskInput, setTaskInput] = useState('')
  const [showPendingOnly, setShowPendingOnly] = useState(false)

  const addTask = () => {
    if (taskInput.trim() === '') return

    const newTask = {
      id: Date.now(),
      text: taskInput.trim(),
      completed: false,
      createdAt: new Date()
    }

    setTasks([...tasks, newTask])
    setTaskInput('')
  }

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ))
  }

  const sortTasks = () => {
    const sorted = [...tasks].sort((a, b) => a.text.localeCompare(b.text))
    setTasks(sorted)
  }

  const clearAllTasks = () => {
    setTasks([])
  }

  const toggleFilter = () => {
    setShowPendingOnly(!showPendingOnly)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTask()
  }

  const filteredTasks = showPendingOnly
    ? tasks.filter(task => !task.completed)
    : tasks

  const total = tasks.length
  const completed = tasks.filter(task => task.completed).length
  const pending = total - completed

  return (
    <section className="card task-card">
      <h2>📝 Task Manager</h2>
      <div className="task-input-group">
        <input
          type="text"
          placeholder="Add a new task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={addTask}>Add</button>
      </div>
      <div className="task-controls">
        <button onClick={sortTasks}>Sort A-Z</button>
        <button onClick={clearAllTasks}>Clear All</button>
        <button onClick={toggleFilter}>
          {showPendingOnly ? 'Show All' : 'Show Pending'}
        </button>
      </div>
      <ul className="task-list">
        {filteredTasks.map(task => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
            <span>{task.text}</span>
            <div>
              <button
                className="complete-btn"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? '↩️' : '✓'}
              </button>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
      <p className="task-stats">
        📊 Total: {total} | ✅ Completed: {completed} | ⏳ Pending: {pending}
      </p>
    </section>
  )
}

// ⚠️ THIS WAS THE PROBLEMATIC COMPONENT - NOW FIXED
function DateCalculator() {
  const [dateInput, setDateInput] = useState(() => {
    return new Date().toISOString().split('T')[0]
  })
  const [result, setResult] = useState('')

  const handleOperation = (operation) => {
    if (dateInput === '') {
      setResult('⚠️ Please select a date!')
      return
    }

    const selectedDate = new Date(dateInput)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    let output = ''

    switch (operation) {
      case 'daysuntil': {
        const days = daysBetween(today, selectedDate)
        if (selectedDate > today) {
          output = `📅 ${days} days until ${selectedDate.toDateString()}`
        } else if (selectedDate < today) {
          output = `📅 ${days} days since ${selectedDate.toDateString()}`
        } else {
          output = `📅 That's today!`
        }
        break
      }

      case 'dayname': {
        const dayName = getDayName(selectedDate)
        output = `📅 ${selectedDate.toDateString()} is a ${dayName}`
        break
      }

      case 'age': {
        if (selectedDate > today) {
          output = '⚠️ Birth date cannot be in the future!'
        } else {
          const age = calculateAge(selectedDate)
          output = `🎂 Age: ${age.years} years, ${age.months} months, ${age.days} days`
        }
        break
      }

      case 'adddays': {
        const newDate = addDaysToDate(selectedDate, 30)
        output = `📅 30 days after: ${newDate.toDateString()} (${getDayName(newDate)})`
        break
      }

      default:
        output = ''
    }

    setResult(output)
  }

  return (
    <section className="card date-card">
      <h2>📅 Date Calculator</h2>
      <input
        type="date"
        value={dateInput}
        onChange={(e) => setDateInput(e.target.value)}
      />
      <div className="btn-group">
        <button onClick={() => handleOperation('daysuntil')}>Days Until</button>
        <button onClick={() => handleOperation('dayname')}>Day Name</button>
        <button onClick={() => handleOperation('age')}>Your Age</button>
        <button onClick={() => handleOperation('adddays')}>+30 Days</button>
      </div>
      <p className="result">{result}</p>
    </section>
  )
}

function App() {
  const [dateTime, setDateTime] = useState(formatDate(new Date()))

  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(formatDate(new Date()))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="container">
      <header>
        <h1>📊 Personal Dashboard</h1>
        <div className="datetime-display">{dateTime}</div>
      </header>

      <main className="dashboard-grid">
        <GreetingCard />
        <StringManipulator />
        <MathCalculator />
        <NumberUtilities />
        <TaskManager />
        <DateCalculator />
      </main>

      <footer>
        <p>BUILD BY SHIFAN 😎</p>
      </footer>
    </div>
  )
}

export default App
