console.log('#6. JavaScript homework example file')

/*
 * #1
 * CalorieCalculator
 */
class CalorieCalculator {
  constructor() {
    this.products = new Map()
  }

  addProduct(productName, calories) {
    this.products.set(productName, calories)
  }

  getProductCalories(productName) {
    return this.products.has(productName)
      ? this.products.get(productName)
      : 'Product not found'
  }

  removeProduct(productName) {
    this.products.delete(productName)
  }
}

// Демонстрація використання
// const calorieCalculator = new CalorieCalculator()
// calorieCalculator.addProduct('Apple', 52)
// calorieCalculator.addProduct('Banana', 89)
//
// console.log(calorieCalculator.getProductCalories('Apple')) // 52
// console.log(calorieCalculator.getProductCalories('Banana')) // 89
//
// calorieCalculator.removeProduct('Apple')
// console.log(calorieCalculator.getProductCalories('Apple')) // Product not found


/*
 * #2
 * UniqueUsernames
 */
class UniqueUsernames {
  constructor() {
    this.usernames = new Set()
  }

  addUser(username) {
    this.usernames.add(username)
  }

  exists(username) {
    return this.usernames.has(username)
  }

  count() {
    return this.usernames.size
  }
}

// Демонстрація використання
// const uniqueUsernames = new UniqueUsernames()
// uniqueUsernames.addUser('john_doe')
// uniqueUsernames.addUser('jane_doe')
// uniqueUsernames.addUser('john_doe') // не додається повторно
//
// console.log(`Існує 'john_doe': ${uniqueUsernames.exists('john_doe')}`) // true
// console.log(`Кількість унікальних імен: ${uniqueUsernames.count()}`) // 2

// Експорт для використання в тестах
export { CalorieCalculator, UniqueUsernames }
