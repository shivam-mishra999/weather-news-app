import {
  createContext,
  useState,
  useMemo,
} from 'react';

const ProjectContext = createContext();

const UserContextProvider = ({ children }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [tempUnit, setTempUnit] = useState('C');
  const [weatherType, setWeatherType] = useState(null);
  const [filterEnabled, setFilterEnabled] = useState(false);

  const toggleCategory = (category) => {
    setSelectedCategory((prev) => (prev === category ? null : category));
  };

  const changeTempUnit = (unit) => {
    setTempUnit(unit);
  };

  const toggleFilter = () => {
    setFilterEnabled((prev) => !prev);
  };


  const value = useMemo(() => ({
      selectedCategory,
      toggleCategory,
      tempUnit,
      changeTempUnit,
      weatherType,
      setWeatherType,
      filterEnabled,
      toggleFilter,
    }),
    [selectedCategory, tempUnit, weatherType, filterEnabled]
  );

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};
export { ProjectContext, UserContextProvider };