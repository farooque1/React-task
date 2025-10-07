# Portfolio Management Utils Structure

This project has been refactored to follow better separation of concerns and improve code reusability.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Home.tsx
│   ├── Portfolio.tsx
│   ├── Sidebar.tsx
│   └── Layout.tsx
├── data/               # Data files and services
│   ├── rawNAVData.json     # Raw NAV data in JSON format
│   ├── portfolioService.ts # Data loading and transformation service
│   ├── blogData.ts         # Blog posts data
│   └── portfolioData.ts    # Legacy file (backward compatibility)
├── types/              # TypeScript type definitions
│   └── portfolio.ts        # Portfolio-related types
├── utils/              # Reusable utility functions
│   └── portfolioCalculations.ts # Portfolio calculation utilities
└── ...
```

## 🔧 Utils and Services

### Types (`src/types/portfolio.ts`)
- `NAVData` - Structure for NAV data points
- `MonthlyReturn` - Monthly return calculations
- `YearlyReturn` - Yearly breakdown structure
- `PortfolioInfo` - Portfolio metadata
- `DrawdownData` - Drawdown calculation results

### Portfolio Calculations (`src/utils/portfolioCalculations.ts`)
Reusable calculation functions:
- `transformRawNAVData()` - Converts JSON data to structured format
- `calculateMonthlyReturns()` - Computes monthly performance
- `calculateYearlyReturns()` - Creates yearly breakdown table
- `calculateDrawdown()` - Calculates portfolio drawdowns
- `formatPercentage()` - Formats percentage display
- `getCellClass()` - Returns CSS class for positive/negative values
- `prepareChartData()` - Prepares data for chart visualization

### Portfolio Service (`src/data/portfolioService.ts`)
Data loading and transformation:
- `getProcessedNAVData()` - Loads and processes NAV data
- `getPortfolioInfo()` - Returns portfolio metadata

## 📊 Data Flow

1. **Raw Data** (`rawNAVData.json`) → 
2. **Service Layer** (`portfolioService.ts`) → 
3. **Utils Layer** (`portfolioCalculations.ts`) → 
4. **Components** (`Portfolio.tsx`)

## 🎯 Benefits of This Structure

### ✅ **Separation of Concerns**
- **Data**: JSON files and services handle data loading
- **Logic**: Utils contain pure calculation functions
- **Types**: Centralized type definitions
- **UI**: Components focus on presentation

### ✅ **Reusability**
- Calculation functions can be used across multiple components
- Data services can be easily extended for new data sources
- Types ensure consistency across the application

### ✅ **Testability**
- Pure functions in utils are easy to unit test
- Data services can be mocked for testing
- Components have minimal business logic

### ✅ **Maintainability**
- Clear separation makes it easy to locate and modify code
- Adding new calculations or data sources is straightforward
- Type safety prevents runtime errors

## 🚀 Usage Examples

```typescript
// Import what you need
import { getProcessedNAVData } from '../data/portfolioService';
import { calculateMonthlyReturns, formatPercentage } from '../utils/portfolioCalculations';

// Use in component
const Portfolio = () => {
  const navData = getProcessedNAVData();
  const monthlyReturns = calculateMonthlyReturns(navData);
  
  return (
    <div>
      {monthlyReturns.map(month => (
        <span key={month.month}>{formatPercentage(month.return)}</span>
      ))}
    </div>
  );
};
```

## 🔄 Migration

The old `portfolioData.ts` file still exists for backward compatibility and re-exports the new structure. You can gradually migrate existing code to use the new imports:

```typescript
// Old way (still works)
import { rawNAVData, calculateMonthlyReturns } from '../data/portfolioData';

// New way (recommended)
import { getProcessedNAVData } from '../data/portfolioService';
import { calculateMonthlyReturns } from '../utils/portfolioCalculations';
```