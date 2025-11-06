"use client"
import { useState } from 'react';

const Agenda = () => {
    const [activeDay, setActiveDay] = useState(1);
  
    const Day1 = () => {
      setActiveDay(1);
    };
  
    const Day2 = () => {
      setActiveDay(2);
    };
  
  return (
    <div id="main" className="w-full mb-16 pt-8 md:mb-40 px-6 md:px-20">
      <div className="titles">
        <span style={{ fontFamily: "'Druk Wide Trial'" }} className="font-black">AG</span>
        <span className="italic font-bold">ENDA</span>
      </div>
      <div data-v-app="">
        <div data-v-412035aa="" className="dayList">
          <a
            data-v-412035aa=""
            id="day1-button"
            href="#"
            onClick={Day1}
            className={`agendaButton ${activeDay === 1 ? 'isActive' : ''}`}
          >
            <span data-v-412035aa="">DAY 01</span>
          </a>
          <a
            data-v-412035aa=""
            id="day2-button"
            href="#"
            onClick={Day2}
            className={`agendaButton ${activeDay === 2 ? 'isActive' : ''}`}
          >
            <span data-v-412035aa="">DAY 02</span>
          </a>
        </div>

        <div data-v-412035aa="" className="agenda">
          {activeDay === 1 && (
            <div data-v-412035aa="" id="day1-list" className="agendaList">
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">12:00 - 13:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">CHECK IN</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">13:30 - 14:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">OPENING CEREMONY</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">14:30 - 15:30</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">PANEL DISCUSSION</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">15:30 - 16:30</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">MUSIC AND COFFEE BREAK</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">16:30 - 18:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">WORKSHOPS</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">18:00 - 19:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">FUN-ZONE</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">19:30 - 21:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">DINNER</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">21:00 -&gt;</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">HACKATHON KICKOFF</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">00:00 - 01:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">BOILER ROOM</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeDay === 2 && (
            <div data-v-412035aa="" id="day2-list" className="agendaList">
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">07:00 - 08:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">BREAKFAST</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">08:00 - 10:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">PANEL DISCUSSIONS</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">10:00 - 11:00</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">BREAK</div>
                  </div>
                </div>
              </div>
              <div data-v-412035aa="" className="agendaItem">
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="time">11:00 - 12:30</div>
                  </div>
                  <div data-v-412035aa="" className="right"></div>
                </div>
                <div data-v-412035aa="" className="agendaItemSection">
                  <div data-v-412035aa="" className="left">
                    <div data-v-412035aa="" className="title">WRAP-UP AND NETWORKING</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Agenda;
