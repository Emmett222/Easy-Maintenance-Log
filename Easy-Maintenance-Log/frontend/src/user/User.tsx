import "./User.css";
import { useNavigate } from "react-router-dom";
import LoggedInNav from "../components/LoggedInNav";
import BrightHeader from "../components/styling/BrightHeader";
import { useEffect, useState } from "react";
import { logout } from "../services/api";
import MeterBorder from "../components/styling/MeterBorder";
import MeterScreen from "../components/styling/MeterScreen";
import {
  deleteCarByID,
  getCars,
  updateColor,
  updateName,
  type Car,
} from "../services/cars";
import BrightInput from "../components/styling/BrightInput";
import BrightButton from "../components/styling/BrightButton";
import { changeUpcomingMiles, changeUpcomingTime, getUserSettings } from "../services/userSettings";

function User() {
  const navigate = useNavigate();
  const [cars, setCars] = useState<Car[]>([]);
  const [newName, setNewName] = useState<Record<number, string>>({});
  const [newColor, setNewColor] = useState<Record<number, string>>({});

  const [userSettings, setUserSettings] = useState<Record<string, number>>({});
  const [milesHide, setMilesHide] = useState(0);
  const [timeHide, setTimeHide] = useState(0);

  useEffect(() => {
    fillCars();
    fillUserSettings();
  }, []); // Empty array so it runs once on first render.

  function fillCars() {
    getCars().then((result) => {
      setCars(result);
    });
  }

  function fillUserSettings() {
    getUserSettings().then((result) => {
      setUserSettings({
        miles: result.upcoming_miles_hide,
        time: result.upcoming_time_hide,
      });
    });
  }

  function nameUpdate(carID: number) {
    updateName(carID, newName[carID]).then(() => {
      fillCars();
    });
  }

  function colorUpdate(carID: number) {
    updateColor(carID, newColor[carID]).then(() => {
      fillCars();
    });
  }

  function deleteCar(carID: number) {
    deleteCarByID(carID).then(() => {
      fillCars();
    });
  }

  function milesUpdate() {
    changeUpcomingMiles(milesHide).then((result) => {
      setUserSettings({
        miles: result.upcoming_miles_hide,
        time: result.upcoming_time_hide,
      });
    });
  }

  function timeUpdate() {
    changeUpcomingTime(timeHide).then((result) => {
      setUserSettings({
        miles: result.upcoming_miles_hide,
        time: result.upcoming_time_hide,
      });
    });
  }

  function handleLogOut() {
    // Needed so it doesn't fire on page load.
    logout(navigate);
  }

  return (
    <section>
      <title>User Settings - Easy Maintenance Log</title>
      <LoggedInNav showPrint={false} />
      <section id="userAll" className="pageTransition">
        <section id="userLeft">
          <BrightHeader headerNumber={2}>User Settings</BrightHeader>
          <MeterBorder id="userBorderGeneral" radius={320}>
            <MeterScreen>
              <section className="userHorizontal">
                <BrightHeader headerNumber={3}>Log Out</BrightHeader>
                <BrightButton
                  onClick={handleLogOut}
                  borderRadius={"10px"}
                  width={""}
                  height={""}
                >
                  Logout
                </BrightButton>
              </section>
              <hr />
              <section className="userHorizontal">
                <BrightHeader headerNumber={3}>
                  Miles until upcoming reminder hides
                </BrightHeader>
                <section className="smallForm">
                  <p>{userSettings.miles} miles</p>
                  <BrightInput
                    type="number"
                    id="timeChange"
                    onChange={(e: { target: { value: number } }) =>
                      setMilesHide(e.target.value)
                    }
                    required={false}
                  />
                  <BrightButton
                    onClick={() => milesUpdate()}
                    borderRadius={"10px"}
                    width={""}
                    height={""}
                  >
                    Submit
                  </BrightButton>
                </section>
              </section>
              <hr />
              <section className="userHorizontal">
                <BrightHeader headerNumber={3}>
                  Time until upcoming reminder hides
                </BrightHeader>
                <section className="smallForm">
                  <p>{userSettings.time} weeks</p>
                  <BrightInput
                    type="number"
                    id="timeChange"
                    onChange={(e: { target: { value: number } }) =>
                      setTimeHide(e.target.value)
                    }
                    required={false}
                  />
                  <BrightButton
                    onClick={() => timeUpdate()}
                    borderRadius={"10px"}
                    width={""}
                    height={""}
                  >
                    Submit
                  </BrightButton>
                </section>
              </section>
              <hr />
            </MeterScreen>
          </MeterBorder>
        </section>
        <section id="userRight">
          <BrightHeader headerNumber={2}>Car Settings</BrightHeader>
          <MeterBorder id="userBorderCars" radius={320}>
            <MeterScreen>
              {cars.map((car) => (
                <section id="allCarsSettings" key={car.id}>
                  <section id="individualCarSettings">
                    <BrightHeader color={car.color} headerNumber={4}>
                      {car.name}
                    </BrightHeader>
                    <section className="smallForm">
                      <p>Change name:</p>
                      <BrightInput
                        type="text"
                        id="nameChange"
                        onChange={(e: { target: { value: string } }) =>
                          setNewName({
                            [car.id]: e.target.value,
                          })
                        }
                        color={car.color}
                        required={false}
                      />
                      <BrightButton
                        onClick={() => nameUpdate(car.id)}
                        color={car.color}
                        borderRadius={"10px"}
                        width={""}
                        height={""}
                      >
                        Submit
                      </BrightButton>
                    </section>
                    <section className="smallForm">
                      <p>Change color:</p>
                      <BrightInput
                        type={"color"}
                        id={"colorChange"}
                        onChange={(e: { target: { value: string } }) =>
                          setNewColor({
                            [car.id]: e.target.value,
                          })
                        }
                        value={""}
                        color={car.color}
                        required={false}
                      />
                      <BrightButton
                        onClick={() => colorUpdate(car.id)}
                        color={car.color}
                        borderRadius={"10px"}
                        width={""}
                        height={""}
                      >
                        Submit
                      </BrightButton>
                    </section>
                    <section className="smallForm">
                      <p>Delete car:</p>
                      <BrightButton
                        color={car.color}
                        borderRadius={"20px"}
                        onClick={() => deleteCar(car.id)}
                        width={""}
                        height={""}
                      >
                        Delete
                      </BrightButton>
                    </section>
                  </section>
                  <hr />
                </section>
              ))}
            </MeterScreen>
          </MeterBorder>
        </section>
      </section>
    </section>
  );
}

export default User;
