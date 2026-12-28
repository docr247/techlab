// Course content for the MTE 3123 site. Edit this file to add lessons, files, videos or animations.
// To show an animation, set its hidden to false and list the lesson ids it belongs to.
window.COURSE = {
 "code": "MTE 3123",
 "name": "Microcontrollers",
 "college": "Higher Colleges of Technology",
 "author": "Dr Ravi Suppiah",
 "playlist": "https://www.youtube.com/playlist?list=PLQ62KFi9LtiU",
 "updated": "28 December 2026",
 "clos": [
  {
   "n": 1,
   "title": "Explain the hardware and software architecture of a typical microcontroller system",
   "detail": "What an embedded system is, the parts of the ATmega328P and how your code becomes signals on a pin."
  },
  {
   "n": 2,
   "title": "Implement the process of development from flowchart to program",
   "detail": "From a flowchart to working Arduino code: LEDs, switches and serial output, simulated first in Tinkercad."
  },
  {
   "n": 3,
   "title": "Create codes for the programming of AVR microcontrollers",
   "detail": "Bare-metal programming: bit manipulation, port registers, timers, interrupts, register PWM and echo timing."
  },
  {
   "n": 4,
   "title": "Implement solutions using on/off-board peripherals and modules",
   "detail": "ADC, PWM, the motor driver, the ultrasonic and IR sensors and the LCD, all on your own maze robot."
  },
  {
   "n": 5,
   "title": "Project: the MicroMaze Challenge",
   "detail": "Build, program and race your own robot through a maze it has never seen. Workshops M1 to M6 and the lab sign-off sheets."
  }
 ],
 "animations": [
  {
   "id": "inside-the-mcu",
   "title": "Inside the microcontroller: from code to pin",
   "href": "sims/inside-the-mcu/",
   "lessons": [
    "l1"
   ],
   "hidden": false
  },
  {
   "id": "rc-charging",
   "title": "RC charging and discharging",
   "href": "sims/rc-charging/",
   "lessons": [],
   "hidden": true
  },
  {
   "id": "avr-gpio-registers",
   "title": "From C code to pin: AVR GPIO registers",
   "href": "sims/avr-gpio-registers/",
   "lessons": [
    "l23",
    "l24"
   ],
   "hidden": false
  },
  {
   "id": "led-resistor",
   "title": "Choosing an LED resistor",
   "href": "sims/led-resistor/",
   "lessons": [
    "l3",
    "l4"
   ],
   "hidden": false
  },
  {
   "id": "active-high-low",
   "title": "Active-high vs active-low switches",
   "href": "sims/active-high-low/",
   "lessons": [
    "l5"
   ],
   "hidden": false
  },
  {
   "id": "push-button-legs",
   "title": "The 4-leg push button",
   "href": "sims/push-button-legs/",
   "lessons": [
    "l6",
    "l7"
   ],
   "hidden": false
  },
  {
   "id": "switch-bounce",
   "title": "Switch bounce and debouncing",
   "href": "sims/switch-bounce/",
   "lessons": [
    "l8",
    "l10"
   ],
   "hidden": false
  },
  {
   "id": "uart-frame",
   "title": "Serial (UART): one character, bit by bit",
   "href": "sims/uart-frame/",
   "lessons": [
    "l9",
    "l10"
   ],
   "hidden": false
  },
  {
   "id": "adc-ldr",
   "title": "ADC: from light to a number",
   "href": "sims/adc-ldr/",
   "lessons": [
    "l11",
    "l12"
   ],
   "hidden": false
  },
  {
   "id": "pwm-average",
   "title": "PWM: duty cycle and average voltage",
   "href": "sims/pwm-average/",
   "lessons": [
    "l13",
    "l14"
   ],
   "hidden": false
  },
  {
   "id": "robot-pinmap",
   "title": "The maze robot: pin map and power",
   "href": "sims/robot-pinmap/",
   "lessons": [
    "l15",
    "l16"
   ],
   "hidden": false
  },
  {
   "id": "h-bridge",
   "title": "H-bridge: forward, reverse, brake and coast",
   "href": "sims/h-bridge/",
   "lessons": [
    "l17"
   ],
   "hidden": false
  },
  {
   "id": "differential-drive",
   "title": "Drive straight and turn 90°",
   "href": "sims/differential-drive/",
   "lessons": [
    "l18"
   ],
   "hidden": false
  },
  {
   "id": "ultrasonic-echo",
   "title": "Ultrasonic sensor: timing an echo",
   "href": "sims/ultrasonic-echo/",
   "lessons": [
    "l19"
   ],
   "hidden": false
  },
  {
   "id": "ir-trip",
   "title": "IR sensors: setting the trip point",
   "href": "sims/ir-trip/",
   "lessons": [
    "l20"
   ],
   "hidden": false
  },
  {
   "id": "millis-state-machine",
   "title": "State machines and millis()",
   "href": "sims/millis-state-machine/",
   "lessons": [
    "m2"
   ],
   "hidden": false
  },
  {
   "id": "wall-follow",
   "title": "Wall following: staying off the walls",
   "href": "sims/wall-follow/",
   "lessons": [
    "m3"
   ],
   "hidden": false
  },
  {
   "id": "maze-decisions",
   "title": "Navigate the maze: the open-path rule",
   "href": "sims/maze-decisions/",
   "lessons": [
    "m4"
   ],
   "hidden": false
  },
  {
   "id": "bit-manipulation",
   "title": "Bit manipulation: set, clear, toggle, test",
   "href": "sims/bit-manipulation/",
   "lessons": [
    "l22"
   ],
   "hidden": false
  },
  {
   "id": "timer-counter",
   "title": "Timers by register: normal mode and CTC",
   "href": "sims/timer-counter/",
   "lessons": [
    "l25",
    "l26"
   ],
   "hidden": false
  },
  {
   "id": "timer-interrupts",
   "title": "Timer interrupts: jumping to the ISR",
   "href": "sims/timer-interrupts/",
   "lessons": [
    "l27"
   ],
   "hidden": false
  },
  {
   "id": "fast-pwm-registers",
   "title": "Motor PWM by registers: Timer 0 fast PWM",
   "href": "sims/fast-pwm-registers/",
   "lessons": [
    "l28"
   ],
   "hidden": false
  },
  {
   "id": "timer1-echo",
   "title": "Echo timing with Timer 1",
   "href": "sims/timer1-echo/",
   "lessons": [
    "l29"
   ],
   "hidden": false
  },
  {
   "id": "debug-robot",
   "title": "Debug your robot",
   "href": "sims/debug-robot/",
   "lessons": [
    "m5"
   ],
   "hidden": false
  }
 ],
 "lessons": [
  {
   "id": "l1",
   "code": "Lesson 01",
   "title": "Introduction to Embedded Systems",
   "clo": 1,
   "week": 1,
   "outcome": "Name the parts of a microcontroller and trace code from the compiler, into flash, through the CPU, to a pin",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 01 - Introduction to Embedded Systems.pdf",
     "href": "materials/l1/MTE 3123 Lesson 01 - Introduction to Embedded Systems.pdf",
     "kb": 383
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 01 - Self-Check Tutorial.pdf",
     "href": "materials/l1/MTE 3123 Lesson 01 - Self-Check Tutorial.pdf",
     "kb": 101
    }
   ],
   "videos": [
    {
     "id": "HasOrc_jWx4",
     "title": "Embedded Systems: Inside the Chip",
     "meta": "Lesson 1 video · 8 min",
     "desc": "What an embedded system is, microcontroller vs microprocessor, the Uno board and the parts inside the ATmega328P.",
     "t": null
    },
    {
     "id": "gfi19Tf5rt4",
     "title": "How a Microcontroller Runs Your Code (Tech 101 Ep 2)",
     "meta": "Tech 101 · 8 min",
     "desc": "Follows your code from the compiler, into flash, through the CPU and out to a pin, in six steps.",
     "t": null
    }
   ],
   "animations": [
    "inside-the-mcu"
   ]
  },
  {
   "id": "l2",
   "code": "Lesson 02",
   "title": "Arduino Programming with Tinkercad",
   "clo": 1,
   "week": 1,
   "outcome": "Simulate code without hardware",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 02 - Arduino Programming with Tinkercad.pdf",
     "href": "materials/l2/MTE 3123 Lesson 02 - Arduino Programming with Tinkercad.pdf",
     "kb": 289
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 02 - Self-Check Tutorial.pdf",
     "href": "materials/l2/MTE 3123 Lesson 02 - Self-Check Tutorial.pdf",
     "kb": 83
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 02 - Lab Sheet.pdf",
     "href": "materials/l2/MTE 3123 Lesson 02 - Lab Sheet.pdf",
     "kb": 109
    }
   ],
   "videos": [
    {
     "id": "rT7y5MLIn4c",
     "title": "Arduino Programming with Tinkercad",
     "meta": "Lesson 2 video · 14 min",
     "desc": "Set up Tinkercad Circuits and write and simulate your first Arduino programs in the browser.",
     "t": null
    },
    {
     "id": "PxfTygqiiFs",
     "title": "One Address Lights This LED",
     "meta": "Lesson 1 companion · 4 min",
     "desc": "What digitalWrite(13, HIGH) really does inside the chip: Port B, bit 5.",
     "t": null
    },
    {
     "id": "eSp95T0X8_0",
     "title": "Arduino Output Interfacing",
     "meta": "Lesson 3 video · 6 min · look ahead",
     "desc": "How the HIGH and LOW in your code become real voltages on a pin.",
     "t": null
    }
   ],
   "animations": []
  },
  {
   "id": "l3",
   "code": "Lesson 03",
   "title": "Arduino Output Interfacing",
   "clo": 2,
   "week": 2,
   "outcome": "Link code to pin voltages",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 03 - Arduino Output Interfacing.pdf",
     "href": "materials/l3/MTE 3123 Lesson 03 - Arduino Output Interfacing.pdf",
     "kb": 266
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 03 - Self-Check Tutorial.pdf",
     "href": "materials/l3/MTE 3123 Lesson 03 - Self-Check Tutorial.pdf",
     "kb": 70
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 03 - Lab Sheet.pdf",
     "href": "materials/l3/MTE 3123 Lesson 03 - Lab Sheet.pdf",
     "kb": 106
    }
   ],
   "videos": [
    {
     "id": "eSp95T0X8_0",
     "title": "Arduino digitalWrite: Logic Levels to Voltages",
     "meta": "Lesson 3 video · 6 min",
     "desc": "How HIGH and LOW become logic 1 and 0, and then 5 V and 0 V on a pin.",
     "t": null
    },
    {
     "id": "PxfTygqiiFs",
     "title": "One Address Lights This LED",
     "meta": "Lesson 1 companion · 4 min",
     "desc": "What digitalWrite(13, HIGH) really does inside the chip: Port B, bit 5.",
     "t": null
    },
    {
     "id": "LvMZSaHyzHo",
     "title": "Wire an External LED to Arduino in Tinkercad",
     "meta": "Lesson 4 video · 8 min · look ahead",
     "desc": "The breadboard, the LED's legs and the resistor, wired step by step.",
     "t": null
    }
   ],
   "animations": [
    "led-resistor"
   ]
  },
  {
   "id": "l4",
   "code": "Lesson 04",
   "title": "Interfacing to External LED",
   "clo": 2,
   "week": 2,
   "outcome": "Wire the status LED",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 04 - Interfacing to External LED.pdf",
     "href": "materials/l4/MTE 3123 Lesson 04 - Interfacing to External LED.pdf",
     "kb": 253
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 04 - Self-Check Tutorial.pdf",
     "href": "materials/l4/MTE 3123 Lesson 04 - Self-Check Tutorial.pdf",
     "kb": 63
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 04 - Lab Sheet.pdf",
     "href": "materials/l4/MTE 3123 Lesson 04 - Lab Sheet.pdf",
     "kb": 98
    }
   ],
   "videos": [
    {
     "id": "LvMZSaHyzHo",
     "title": "Wire an External LED to Arduino in Tinkercad",
     "meta": "Lesson 4 video · 8 min",
     "desc": "The breadboard, the LED's legs and the resistor, wired step by step.",
     "t": null
    },
    {
     "id": "eSp95T0X8_0",
     "title": "Arduino digitalWrite: Logic Levels to Voltages",
     "meta": "Lesson 3 video · 6 min",
     "desc": "Why a HIGH pin lights the LED: 5 V against GND.",
     "t": null
    },
    {
     "id": "_LxXrUDm2CY",
     "title": "Active-High vs Active-Low Switches",
     "meta": "Lesson 5 video · 12 min · look ahead",
     "desc": "Inputs next: how to wire a switch with a pull-up or pull-down resistor.",
     "t": null
    }
   ],
   "animations": [
    "led-resistor"
   ]
  },
  {
   "id": "l5",
   "code": "Lesson 05",
   "title": "Active-High vs Active-Low Switches",
   "clo": 2,
   "week": 2,
   "outcome": "Choose a pull-up or pull-down",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 05 - Active-High vs Active-Low Switches.pdf",
     "href": "materials/l5/MTE 3123 Lesson 05 - Active-High vs Active-Low Switches.pdf",
     "kb": 238
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 05 - Self-Check Tutorial.pdf",
     "href": "materials/l5/MTE 3123 Lesson 05 - Self-Check Tutorial.pdf",
     "kb": 58
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 05 - Lab Sheet.pdf",
     "href": "materials/l5/MTE 3123 Lesson 05 - Lab Sheet.pdf",
     "kb": 91
    }
   ],
   "videos": [
    {
     "id": "_LxXrUDm2CY",
     "title": "Active-High vs Active-Low Switches",
     "meta": "Lesson 5 video · 12 min",
     "desc": "Both configurations for a 2-pin and a 4-pin switch, with the pull-up or pull-down resistor.",
     "t": null
    },
    {
     "id": "St7q_rrv0jQ",
     "title": "Active-High Push Button Wiring on a Breadboard",
     "meta": "Lesson 6 video · 7 min · look ahead",
     "desc": "The active-high button built in Tinkercad and checked with a multimeter.",
     "t": null
    },
    {
     "id": "SGVg3CXF-EU",
     "title": "Active-Low Push Button with Pull-Up Resistor",
     "meta": "Lesson 7 video · 5 min · look ahead",
     "desc": "The active-low button with a pull-up, reading high until pressed.",
     "t": null
    }
   ],
   "animations": [
    "active-high-low"
   ]
  },
  {
   "id": "l6",
   "code": "Lesson 06",
   "title": "Active-High Switch Design",
   "clo": 2,
   "week": 3,
   "outcome": "Breadboard an active-high switch",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 06 - Active-High Switch Design.pdf",
     "href": "materials/l6/MTE 3123 Lesson 06 - Active-High Switch Design.pdf",
     "kb": 245
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 06 - Self-Check Tutorial.pdf",
     "href": "materials/l6/MTE 3123 Lesson 06 - Self-Check Tutorial.pdf",
     "kb": 65
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 06 - Lab Sheet.pdf",
     "href": "materials/l6/MTE 3123 Lesson 06 - Lab Sheet.pdf",
     "kb": 81
    }
   ],
   "videos": [
    {
     "id": "St7q_rrv0jQ",
     "title": "Active-High Push Button Wiring on a Breadboard",
     "meta": "Lesson 6 video · 7 min",
     "desc": "The active-high button built in Tinkercad with a 9 V battery and checked with a multimeter.",
     "t": null
    },
    {
     "id": "_LxXrUDm2CY",
     "title": "Active-High vs Active-Low Switches",
     "meta": "Lesson 5 video · 12 min · revision",
     "desc": "Why a pull-down gives active-high and a pull-up gives active-low.",
     "t": null
    },
    {
     "id": "SGVg3CXF-EU",
     "title": "Active-Low Push Button with Pull-Up Resistor",
     "meta": "Lesson 7 video · 5 min · look ahead",
     "desc": "The same button wired the other way: high until you press it.",
     "t": null
    }
   ],
   "animations": [
    "push-button-legs"
   ]
  },
  {
   "id": "l7",
   "code": "Lesson 07",
   "title": "Active-Low Switch Configuration",
   "clo": 2,
   "week": 3,
   "outcome": "Breadboard an active-low switch",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 07 - Active-Low Switch Configuration.pdf",
     "href": "materials/l7/MTE 3123 Lesson 07 - Active-Low Switch Configuration.pdf",
     "kb": 228
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 07 - Self-Check Tutorial.pdf",
     "href": "materials/l7/MTE 3123 Lesson 07 - Self-Check Tutorial.pdf",
     "kb": 61
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 07 - Lab Sheet.pdf",
     "href": "materials/l7/MTE 3123 Lesson 07 - Lab Sheet.pdf",
     "kb": 84
    }
   ],
   "videos": [
    {
     "id": "SGVg3CXF-EU",
     "title": "Active-Low Push Button with Pull-Up Resistor",
     "meta": "Lesson 7 video · 5 min",
     "desc": "The active-low button in Tinkercad, with meters on every leg.",
     "t": null
    },
    {
     "id": "St7q_rrv0jQ",
     "title": "Active-High Push Button Wiring on a Breadboard",
     "meta": "Lesson 6 video · 7 min · revision",
     "desc": "The same button wired active-high with a pull-down.",
     "t": null
    },
    {
     "id": "59BinpQQ_Gc",
     "title": "Arduino Push Button and LED: Wiring and Code",
     "meta": "Lesson 8 video · 21 min · look ahead",
     "desc": "The button read with digitalRead() and INPUT_PULLUP to switch an LED.",
     "t": null
    }
   ],
   "animations": [
    "push-button-legs"
   ]
  },
  {
   "id": "l8",
   "code": "Lesson 08",
   "title": "Arduino Switch and LED Design",
   "clo": 2,
   "week": 3,
   "outcome": "Start the robot from a button",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 08 - Arduino Switch and LED Design.pdf",
     "href": "materials/l8/MTE 3123 Lesson 08 - Arduino Switch and LED Design.pdf",
     "kb": 239
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 08 - Self-Check Tutorial.pdf",
     "href": "materials/l8/MTE 3123 Lesson 08 - Self-Check Tutorial.pdf",
     "kb": 71
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 08 - Lab Sheet.pdf",
     "href": "materials/l8/MTE 3123 Lesson 08 - Lab Sheet.pdf",
     "kb": 97
    }
   ],
   "videos": [
    {
     "id": "59BinpQQ_Gc",
     "title": "Arduino Push Button and LED: Wiring and Code",
     "meta": "Lesson 8 video · 21 min",
     "desc": "The LED on pin 10 and the button on pin 2, wired and coded step by step.",
     "t": null
    },
    {
     "id": "SGVg3CXF-EU",
     "title": "Active-Low Push Button with Pull-Up Resistor",
     "meta": "Lesson 7 video · 5 min · revision",
     "desc": "Why a pulled-up button reads high until it is pressed.",
     "t": null
    },
    {
     "id": "X6SzKSMQ-Oc",
     "title": "Arduino Serial Print and Baud Rate Explained",
     "meta": "Lesson 9 video · 11 min · look ahead",
     "desc": "Send the button state to the Serial Monitor.",
     "t": null
    }
   ],
   "animations": [
    "switch-bounce"
   ]
  },
  {
   "id": "l9",
   "code": "Lesson 09",
   "title": "Serial Interface 1",
   "clo": 2,
   "week": 4,
   "outcome": "Print values to the PC",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 09 - Serial Interface 1.pdf",
     "href": "materials/l9/MTE 3123 Lesson 09 - Serial Interface 1.pdf",
     "kb": 231
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 09 - Self-Check Tutorial.pdf",
     "href": "materials/l9/MTE 3123 Lesson 09 - Self-Check Tutorial.pdf",
     "kb": 67
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 09 - Lab Sheet.pdf",
     "href": "materials/l9/MTE 3123 Lesson 09 - Lab Sheet.pdf",
     "kb": 83
    }
   ],
   "videos": [
    {
     "id": "X6SzKSMQ-Oc",
     "title": "Arduino Serial Print and Baud Rate Explained",
     "meta": "Lesson 9 video · 11 min",
     "desc": "Serial.begin(), the baud rate, print() and println(), and printing variables.",
     "t": null
    },
    {
     "id": "59BinpQQ_Gc",
     "title": "Arduino Push Button and LED: Wiring and Code",
     "meta": "Lesson 8 video · 21 min · revision",
     "desc": "The button and LED circuit that Lesson 10 adds prints to.",
     "t": null
    },
    {
     "id": "CTVkibdCXmk",
     "title": "Debug Arduino Code with Serial Print",
     "meta": "Lesson 10 video · 6 min · look ahead",
     "desc": "Serial prints in the button circuit to tell code faults from hardware faults.",
     "t": null
    },
    {
     "id": "ULUrJyVVoms",
     "title": "How Chips Talk: UART vs SPI vs I2C",
     "meta": "Tech 101 · 8 min · going deeper",
     "desc": "What Serial really is: UART, and how it compares with SPI and I2C.",
     "t": null
    }
   ],
   "animations": [
    "uart-frame"
   ]
  },
  {
   "id": "l10",
   "code": "Lesson 10",
   "title": "Serial Interface 2",
   "clo": 2,
   "week": 4,
   "outcome": "Add useful debug prints",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 10 - Serial Interface 2.pdf",
     "href": "materials/l10/MTE 3123 Lesson 10 - Serial Interface 2.pdf",
     "kb": 217
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 10 - Self-Check Tutorial.pdf",
     "href": "materials/l10/MTE 3123 Lesson 10 - Self-Check Tutorial.pdf",
     "kb": 67
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 10 - Lab Sheet.pdf",
     "href": "materials/l10/MTE 3123 Lesson 10 - Lab Sheet.pdf",
     "kb": 84
    }
   ],
   "videos": [
    {
     "id": "CTVkibdCXmk",
     "title": "Debug Arduino Code with Serial Print",
     "meta": "Lesson 10 video · 6 min",
     "desc": "Serial prints added to the button and LED circuit to check which code runs.",
     "t": null
    },
    {
     "id": "X6SzKSMQ-Oc",
     "title": "Arduino Serial Print and Baud Rate Explained",
     "meta": "Lesson 9 video · 11 min · revision",
     "desc": "Serial.begin(), the baud rate, print() and println().",
     "t": null
    },
    {
     "id": "59BinpQQ_Gc",
     "title": "Arduino Push Button and LED: Wiring and Code",
     "meta": "Lesson 8 video · 21 min · revision",
     "desc": "The button and LED circuit this lesson debugs.",
     "t": null
    }
   ],
   "animations": [
    "switch-bounce",
    "uart-frame"
   ]
  },
  {
   "id": "l22",
   "code": "Lesson 22",
   "title": "Bit Manipulation",
   "clo": 3,
   "week": 12,
   "outcome": "Set, clear and toggle bits",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 22 - Bit Manipulation.pdf",
     "href": "materials/l22/MTE 3123 Lesson 22 - Bit Manipulation.pdf",
     "kb": 183
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 22 - Self-Check Tutorial.pdf",
     "href": "materials/l22/MTE 3123 Lesson 22 - Self-Check Tutorial.pdf",
     "kb": 53
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 22 - Lab Sheet.pdf",
     "href": "materials/l22/MTE 3123 Lesson 22 - Lab Sheet.pdf",
     "kb": 67
    }
   ],
   "videos": [
    {
     "id": "9SJfuxdPgf8",
     "title": "Bit Manipulation Techniques",
     "meta": "Lesson 22 video · 12 min",
     "desc": "OR to set, AND to clear, masks.",
     "t": null
    },
    {
     "id": "CZyzzRXozqI",
     "title": "ATmega328P Bare-Metal Programming",
     "meta": "Lesson 23 video · 12 min · same session",
     "desc": "DDRB and PORTB: the registers you mask.",
     "t": null
    },
    {
     "id": "bDS3LCAOus0",
     "title": "Bit Extraction and PINx",
     "meta": "Lesson 24 video · look ahead",
     "desc": "Read one bit from PINx.",
     "t": null
    },
    {
     "id": "J-OwW7EBVDc",
     "title": "Kit, Pin Map and Power",
     "meta": "Lesson 15 video · revision",
     "desc": "Which robot pins sit on Port B.",
     "t": null
    }
   ],
   "animations": [
    "bit-manipulation"
   ]
  },
  {
   "id": "l23",
   "code": "Lesson 23",
   "title": "Bare-Metal Port IO",
   "clo": 3,
   "week": 12,
   "outcome": "Configure port pins with DDRx and PORTx",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 23 - Bare-Metal Port IO.pdf",
     "href": "materials/l23/MTE 3123 Lesson 23 - Bare-Metal Port IO.pdf",
     "kb": 171
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 23 - Self-Check Tutorial.pdf",
     "href": "materials/l23/MTE 3123 Lesson 23 - Self-Check Tutorial.pdf",
     "kb": 58
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 23 - Lab Sheet.pdf",
     "href": "materials/l23/MTE 3123 Lesson 23 - Lab Sheet.pdf",
     "kb": 75
    }
   ],
   "videos": [
    {
     "id": "CZyzzRXozqI",
     "title": "ATmega328P Bare-Metal Programming",
     "meta": "Lesson 23 video · 12 min",
     "desc": "Ports, DDRx and PORTx, with an LED on PB4.",
     "t": null
    },
    {
     "id": "9SJfuxdPgf8",
     "title": "Bit Manipulation Techniques",
     "meta": "Lesson 22 video · same session",
     "desc": "Set and clear one bit safely.",
     "t": null
    },
    {
     "id": "bDS3LCAOus0",
     "title": "Bit Extraction and PINx",
     "meta": "Lesson 24 video · look ahead",
     "desc": "Read the start button by register.",
     "t": null
    },
    {
     "id": "J-OwW7EBVDc",
     "title": "Kit, Pin Map and Power",
     "meta": "Lesson 15 video · revision",
     "desc": "The robot pin map.",
     "t": null
    }
   ],
   "animations": [
    "avr-gpio-registers"
   ]
  },
  {
   "id": "l24",
   "code": "Lesson 24",
   "title": "Reading PINx",
   "clo": 3,
   "week": 12,
   "outcome": "Read the start button with PINx",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 24 - Reading PINx.pdf",
     "href": "materials/l24/MTE 3123 Lesson 24 - Reading PINx.pdf",
     "kb": 176
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 24 - Self-Check Tutorial.pdf",
     "href": "materials/l24/MTE 3123 Lesson 24 - Self-Check Tutorial.pdf",
     "kb": 52
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 24 - Lab Sheet.pdf",
     "href": "materials/l24/MTE 3123 Lesson 24 - Lab Sheet.pdf",
     "kb": 69
    }
   ],
   "videos": [
    {
     "id": "bDS3LCAOus0",
     "title": "Bit Extraction and PINx",
     "meta": "Lesson 24 video · 19 min",
     "desc": "Inputs, PINx and extracting one bit.",
     "t": null
    },
    {
     "id": "9SJfuxdPgf8",
     "title": "Bit Manipulation Techniques",
     "meta": "Lesson 22 video · revision",
     "desc": "The masks used here.",
     "t": null
    },
    {
     "id": "CZyzzRXozqI",
     "title": "Bare-Metal Programming",
     "meta": "Lesson 23 video · revision",
     "desc": "DDRx and PORTx.",
     "t": null
    },
    {
     "id": "Ybwt6EvTrl8",
     "title": "Timers in AT328P",
     "meta": "Lesson 25 video · look ahead",
     "desc": "Configure a timer by register.",
     "t": null
    }
   ],
   "animations": [
    "avr-gpio-registers"
   ]
  },
  {
   "id": "l25",
   "code": "Lesson 25",
   "title": "Timers by Register",
   "clo": 3,
   "week": 13,
   "outcome": "Configure a timer",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 25 - Timers by Register.pdf",
     "href": "materials/l25/MTE 3123 Lesson 25 - Timers by Register.pdf",
     "kb": 190
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 25 - Self-Check Tutorial.pdf",
     "href": "materials/l25/MTE 3123 Lesson 25 - Self-Check Tutorial.pdf",
     "kb": 56
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 25 - Lab Sheet.pdf",
     "href": "materials/l25/MTE 3123 Lesson 25 - Lab Sheet.pdf",
     "kb": 67
    }
   ],
   "videos": [
    {
     "id": "Ybwt6EvTrl8",
     "title": "Timers in AT328P: Get it Right!",
     "meta": "Lesson 25 video · 28 min",
     "desc": "Timers, prescaler, TCNT, OCR and flags.",
     "t": null
    },
    {
     "id": "JaT6fta02gU",
     "title": "AT328P Uno Timer CTC Mode",
     "meta": "Lesson 26 video · look ahead",
     "desc": "Let the hardware reset the count.",
     "t": null
    },
    {
     "id": "iiRwrGpYmOU",
     "title": "State Machines and millis()",
     "meta": "M2 video · revision",
     "desc": "millis() is a timer underneath.",
     "t": null
    },
    {
     "id": "FYKfNZzFFAc",
     "title": "How PWM Dims an LED",
     "meta": "Tech 101 · revision",
     "desc": "PWM is a timer mode too.",
     "t": null
    }
   ],
   "animations": [
    "timer-counter"
   ]
  },
  {
   "id": "l26",
   "code": "Lesson 26",
   "title": "CTC Mode",
   "clo": 3,
   "week": 13,
   "outcome": "Set an exact timer period",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 26 - CTC Mode.pdf",
     "href": "materials/l26/MTE 3123 Lesson 26 - CTC Mode.pdf",
     "kb": 181
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 26 - Self-Check Tutorial.pdf",
     "href": "materials/l26/MTE 3123 Lesson 26 - Self-Check Tutorial.pdf",
     "kb": 53
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 26 - Lab Sheet.pdf",
     "href": "materials/l26/MTE 3123 Lesson 26 - Lab Sheet.pdf",
     "kb": 67
    }
   ],
   "videos": [
    {
     "id": "JaT6fta02gU",
     "title": "AT328P Uno Timer CTC Mode",
     "meta": "Lesson 26 video · 21 min",
     "desc": "Large delays, CTC, polling the flag.",
     "t": null
    },
    {
     "id": "Ybwt6EvTrl8",
     "title": "Timers in AT328P",
     "meta": "Lesson 25 video · revision",
     "desc": "Prescaler and timer registers.",
     "t": null
    },
    {
     "id": "Sph32NZobNs",
     "title": "Timers in CTC with Interrupts",
     "meta": "Lesson 27 video · same session",
     "desc": "Let an ISR handle the match.",
     "t": null
    },
    {
     "id": "9SJfuxdPgf8",
     "title": "Bit Manipulation Techniques",
     "meta": "Lesson 22 video · revision",
     "desc": "The ^= toggle used here.",
     "t": null
    }
   ],
   "animations": [
    "timer-counter"
   ]
  },
  {
   "id": "l27",
   "code": "Lesson 27",
   "title": "Timer Interrupts",
   "clo": 3,
   "week": 13,
   "outcome": "Write the 1 ms tick driver",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 27 - Timer Interrupts.pdf",
     "href": "materials/l27/MTE 3123 Lesson 27 - Timer Interrupts.pdf",
     "kb": 181
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 27 - Self-Check Tutorial.pdf",
     "href": "materials/l27/MTE 3123 Lesson 27 - Self-Check Tutorial.pdf",
     "kb": 50
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 27 - Lab Sheet.pdf",
     "href": "materials/l27/MTE 3123 Lesson 27 - Lab Sheet.pdf",
     "kb": 63
    }
   ],
   "videos": [
    {
     "id": "Sph32NZobNs",
     "title": "Timers in CTC with Interrupts",
     "meta": "Lesson 27 video · 23 min",
     "desc": "ISRs, OCIE0A and sei().",
     "t": null
    },
    {
     "id": "JaT6fta02gU",
     "title": "AT328P Uno Timer CTC Mode",
     "meta": "Lesson 26 video · same session",
     "desc": "The CTC set-up the ISR uses.",
     "t": null
    },
    {
     "id": "iiRwrGpYmOU",
     "title": "State Machines and millis()",
     "meta": "M2 video · revision",
     "desc": "The tick replaces millis() in M5.",
     "t": null
    },
    {
     "id": "Ybwt6EvTrl8",
     "title": "Timers in AT328P",
     "meta": "Lesson 25 video · revision",
     "desc": "Timer registers and flags.",
     "t": null
    }
   ],
   "animations": [
    "timer-interrupts"
   ]
  },
  {
   "id": "l28",
   "code": "Lesson 28",
   "title": "Motor PWM by Registers",
   "clo": 3,
   "week": 14,
   "outcome": "Replace analogWrite() with Timer 0 fast PWM",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 28 - Motor PWM by Registers.pdf",
     "href": "materials/l28/MTE 3123 Lesson 28 - Motor PWM by Registers.pdf",
     "kb": 188
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 28 - Self-Check Tutorial.pdf",
     "href": "materials/l28/MTE 3123 Lesson 28 - Self-Check Tutorial.pdf",
     "kb": 52
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 28 - Lab Sheet.pdf",
     "href": "materials/l28/MTE 3123 Lesson 28 - Lab Sheet.pdf",
     "kb": 74
    }
   ],
   "videos": [
    {
     "id": "OUYTniMejqA",
     "title": "Motor PWM by Registers",
     "meta": "Lesson 28 video · 3 min",
     "desc": "Timer 0 Fast PWM on D5 and D6.",
     "t": null
    },
    {
     "id": "Ybwt6EvTrl8",
     "title": "Timers in AT328P",
     "meta": "Lesson 25 video · revision",
     "desc": "TCNT0, prescaler and TCCR0B.",
     "t": null
    },
    {
     "id": "JaT6fta02gU",
     "title": "AT328P Uno Timer CTC Mode",
     "meta": "Lesson 26 video · revision",
     "desc": "OCR0A as a compare value.",
     "t": null
    },
    {
     "id": "fe5SSRs20O4",
     "title": "Echo Timing with Timer 1",
     "meta": "Lesson 29 video · same week",
     "desc": "Replacing pulseIn().",
     "t": null
    }
   ],
   "animations": [
    "fast-pwm-registers"
   ]
  },
  {
   "id": "l29",
   "code": "Lesson 29",
   "title": "Echo Timing with Timer 1",
   "clo": 3,
   "week": 14,
   "outcome": "Replace pulseIn() by timing the echo with Timer 1",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 29 - Echo Timing with Timer 1.pdf",
     "href": "materials/l29/MTE 3123 Lesson 29 - Echo Timing with Timer 1.pdf",
     "kb": 185
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 29 - Self-Check Tutorial.pdf",
     "href": "materials/l29/MTE 3123 Lesson 29 - Self-Check Tutorial.pdf",
     "kb": 52
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 29 - Lab Sheet.pdf",
     "href": "materials/l29/MTE 3123 Lesson 29 - Lab Sheet.pdf",
     "kb": 68
    }
   ],
   "videos": [
    {
     "id": "fe5SSRs20O4",
     "title": "Echo Timing with Timer 1",
     "meta": "Lesson 29 video · 3 min",
     "desc": "Timer 1 stopwatch with a timeout.",
     "t": null
    },
    {
     "id": "OUYTniMejqA",
     "title": "Motor PWM by Registers",
     "meta": "Lesson 28 video · same week",
     "desc": "Timer 0 Fast PWM.",
     "t": null
    },
    {
     "id": "Jg5OYVSWdrY",
     "title": "Ultrasonic Sensor Interface",
     "meta": "Lesson 19 video · revision",
     "desc": "The sensor with pulseIn().",
     "t": null
    },
    {
     "id": "Ybwt6EvTrl8",
     "title": "Timers in AT328P",
     "meta": "Lesson 25 video · revision",
     "desc": "TCNT, prescalers and flags.",
     "t": null
    }
   ],
   "animations": [
    "timer1-echo"
   ]
  },
  {
   "id": "l11",
   "code": "Lesson 11",
   "title": "Analog-to-Digital Conversion",
   "clo": 4,
   "week": 5,
   "outcome": "Explain ADC readings",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 11 - Analog-to-Digital Conversion.pdf",
     "href": "materials/l11/MTE 3123 Lesson 11 - Analog-to-Digital Conversion.pdf",
     "kb": 248
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 11 - Self-Check Tutorial.pdf",
     "href": "materials/l11/MTE 3123 Lesson 11 - Self-Check Tutorial.pdf",
     "kb": 59
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 11 - Lab Sheet.pdf",
     "href": "materials/l11/MTE 3123 Lesson 11 - Lab Sheet.pdf",
     "kb": 90
    }
   ],
   "videos": [
    {
     "id": "pLn3yXXD1Do",
     "title": "Analog-to-Digital Conversion (ADC) Explained",
     "meta": "Lesson 11 video · 7 min",
     "desc": "Why we digitise, the Uno's 10-bit ADC and the reading-to-voltage formula.",
     "t": null
    },
    {
     "id": "9I2E0tDGS2w",
     "title": "Arduino LDR Light Sensor with analogRead",
     "meta": "Lesson 12 video · 16 min · look ahead",
     "desc": "A light sensor on A1, read with analogRead() and printed as volts.",
     "t": null
    },
    {
     "id": "X6SzKSMQ-Oc",
     "title": "Arduino Serial Print and Baud Rate Explained",
     "meta": "Lesson 9 video · 11 min · revision",
     "desc": "You print every ADC reading to the Serial Monitor.",
     "t": null
    },
    {
     "id": "xNxB-5l9WGY",
     "title": "How an ADC Really Works",
     "meta": "Tech 101 · 8 min · going deeper",
     "desc": "How the ADC turns a voltage into a number, one bit at a time.",
     "t": null
    }
   ],
   "animations": [
    "adc-ldr"
   ]
  },
  {
   "id": "l12",
   "code": "Lesson 12",
   "title": "ADC with an LDR",
   "clo": 4,
   "week": 5,
   "outcome": "Read an analog sensor",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 12 - ADC with an LDR.pdf",
     "href": "materials/l12/MTE 3123 Lesson 12 - ADC with an LDR.pdf",
     "kb": 226
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 12 - Self-Check Tutorial.pdf",
     "href": "materials/l12/MTE 3123 Lesson 12 - Self-Check Tutorial.pdf",
     "kb": 62
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 12 - Lab Sheet.pdf",
     "href": "materials/l12/MTE 3123 Lesson 12 - Lab Sheet.pdf",
     "kb": 91
    }
   ],
   "videos": [
    {
     "id": "9I2E0tDGS2w",
     "title": "Arduino LDR Light Sensor with analogRead",
     "meta": "Lesson 12 video · 16 min",
     "desc": "The LDR voltage divider, analogRead() on A1 and a two-column serial table.",
     "t": null
    },
    {
     "id": "pLn3yXXD1Do",
     "title": "Analog-to-Digital Conversion (ADC) Explained",
     "meta": "Lesson 11 video · 7 min · revision",
     "desc": "The 10-bit ADC and the reading-to-voltage formula.",
     "t": null
    },
    {
     "id": "1RxCUpRhrgc",
     "title": "PWM Explained (Pulse Width Modulation)",
     "meta": "Lesson 13 video · 11 min · look ahead",
     "desc": "How switching a pin on and off fast gives an in-between voltage.",
     "t": null
    }
   ],
   "animations": [
    "adc-ldr"
   ]
  },
  {
   "id": "l13",
   "code": "Lesson 13",
   "title": "PWM Explained",
   "clo": 4,
   "week": 5,
   "outcome": "Explain duty cycle",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 13 - PWM Explained.pdf",
     "href": "materials/l13/MTE 3123 Lesson 13 - PWM Explained.pdf",
     "kb": 246
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 13 - Self-Check Tutorial.pdf",
     "href": "materials/l13/MTE 3123 Lesson 13 - Self-Check Tutorial.pdf",
     "kb": 63
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 13 - Lab Sheet.pdf",
     "href": "materials/l13/MTE 3123 Lesson 13 - Lab Sheet.pdf",
     "kb": 99
    }
   ],
   "videos": [
    {
     "id": "1RxCUpRhrgc",
     "title": "PWM Explained (Pulse Width Modulation)",
     "meta": "Lesson 13 video · 11 min",
     "desc": "Why PWM, the duty cycle formula and the Uno's PWM pins.",
     "t": null
    },
    {
     "id": "M1dDNtVhIk8",
     "title": "Applying the PWM Signal to the LED",
     "meta": "Lesson 14 video · 10 min · look ahead",
     "desc": "analogWrite() dims an LED in Tinkercad.",
     "t": null
    },
    {
     "id": "9I2E0tDGS2w",
     "title": "Arduino LDR Light Sensor with analogRead",
     "meta": "Lesson 12 video · 16 min · revision",
     "desc": "The analogRead() pattern used for the IR tables.",
     "t": null
    },
    {
     "id": "FYKfNZzFFAc",
     "title": "How PWM Dims an LED",
     "meta": "Tech 101 · 2 min · going deeper",
     "desc": "Duty cycle and average power, for LEDs and motors alike.",
     "t": null
    }
   ],
   "animations": [
    "pwm-average"
   ]
  },
  {
   "id": "l14",
   "code": "Lesson 14",
   "title": "Applying PWM to the LED",
   "clo": 4,
   "week": 6,
   "outcome": "Vary output with analogWrite()",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 14 - Applying PWM to the LED.pdf",
     "href": "materials/l14/MTE 3123 Lesson 14 - Applying PWM to the LED.pdf",
     "kb": 229
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 14 - Self-Check Tutorial.pdf",
     "href": "materials/l14/MTE 3123 Lesson 14 - Self-Check Tutorial.pdf",
     "kb": 65
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 14 - Lab Sheet.pdf",
     "href": "materials/l14/MTE 3123 Lesson 14 - Lab Sheet.pdf",
     "kb": 77
    }
   ],
   "videos": [
    {
     "id": "M1dDNtVhIk8",
     "title": "Applying the PWM Signal to the LED",
     "meta": "Lesson 14 video · 10 min",
     "desc": "analogWrite() on pin 10, measured with a multimeter in Tinkercad.",
     "t": null
    },
    {
     "id": "1RxCUpRhrgc",
     "title": "PWM Explained (Pulse Width Modulation)",
     "meta": "Lesson 13 video · 11 min · revision",
     "desc": "Duty cycle and the Uno's PWM pins.",
     "t": null
    },
    {
     "id": "YQzYnt0vEbg",
     "title": "ATmega328P Motor Control: PWM and H-Bridge",
     "meta": "Lesson 17 video · 19 min · look ahead",
     "desc": "How PWM and an H-bridge drive and reverse a DC motor.",
     "t": null
    }
   ],
   "animations": [
    "pwm-average"
   ]
  },
  {
   "id": "l15",
   "code": "Lesson 15",
   "title": "Kit, Pin Map and Power",
   "clo": 4,
   "week": 6,
   "outcome": "Wire power safely and label every pin",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 15 - Kit, Pin Map and Power.pdf",
     "href": "materials/l15/MTE 3123 Lesson 15 - Kit, Pin Map and Power.pdf",
     "kb": 238
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 15 - Self-Check Tutorial.pdf",
     "href": "materials/l15/MTE 3123 Lesson 15 - Self-Check Tutorial.pdf",
     "kb": 62
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 15 - Lab Sheet.pdf",
     "href": "materials/l15/MTE 3123 Lesson 15 - Lab Sheet.pdf",
     "kb": 104
    }
   ],
   "videos": [
    {
     "id": "J-OwW7EBVDc",
     "title": "Maze Robot Kit, Pin Map and Power",
     "meta": "Lesson 15 video · 5 min",
     "desc": "The kit, the class pin map, one battery for motors and logic, and the common ground.",
     "t": null
    },
    {
     "id": "M1dDNtVhIk8",
     "title": "Applying the PWM Signal to the LED",
     "meta": "Lesson 14 video · 10 min · revision",
     "desc": "analogWrite(), the same call that sets motor speed on D5 and D6.",
     "t": null
    },
    {
     "id": "YQzYnt0vEbg",
     "title": "ATmega328P Motor Control: PWM and H-Bridge",
     "meta": "Lesson 17 video · 19 min · look ahead",
     "desc": "How the driver's H-bridge drives and reverses each motor.",
     "t": null
    },
    {
     "id": "pTz7SDiaJG0",
     "title": "Build the Robot",
     "meta": "Lesson 16 video · next session",
     "desc": "Assembling the chassis and wiring it to today's pin map.",
     "t": null
    }
   ],
   "animations": [
    "robot-pinmap"
   ]
  },
  {
   "id": "l16",
   "code": "Lesson 16",
   "title": "Build the Maze Robot",
   "clo": 4,
   "week": 7,
   "outcome": "Finish the chassis and wiring",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 16 - Build the Maze Robot.pdf",
     "href": "materials/l16/MTE 3123 Lesson 16 - Build the Maze Robot.pdf",
     "kb": 227
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 16 - Self-Check Tutorial.pdf",
     "href": "materials/l16/MTE 3123 Lesson 16 - Self-Check Tutorial.pdf",
     "kb": 51
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 16 - Lab Sheet.pdf",
     "href": "materials/l16/MTE 3123 Lesson 16 - Lab Sheet.pdf",
     "kb": 81
    }
   ],
   "videos": [
    {
     "id": "pTz7SDiaJG0",
     "title": "Build the Maze Robot",
     "meta": "Lesson 16 video · 4 min",
     "desc": "Chassis, sensors, wiring order, tidy wiring and checks.",
     "t": null
    },
    {
     "id": "J-OwW7EBVDc",
     "title": "Maze Robot Kit, Pin Map and Power",
     "meta": "Lesson 15 video · 5 min · revision",
     "desc": "The pin map and power plan you wire from today.",
     "t": null
    },
    {
     "id": "YQzYnt0vEbg",
     "title": "ATmega328P Motor Control: PWM and H-Bridge",
     "meta": "Lesson 17 video · 19 min · look ahead",
     "desc": "The motor driver you test next session.",
     "t": null
    },
    {
     "id": "8OjKrzIFsC8",
     "title": "The MicroMaze Challenge",
     "meta": "M1 video · 5 min · revision",
     "desc": "The robot size limit and the maze it must solve.",
     "t": null
    }
   ],
   "animations": [
    "robot-pinmap"
   ]
  },
  {
   "id": "l17",
   "code": "Lesson 17",
   "title": "Test the Motor Driver",
   "clo": 4,
   "week": 7,
   "outcome": "Explain how the driver reverses a motor",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 17 - Test the Motor Driver.pdf",
     "href": "materials/l17/MTE 3123 Lesson 17 - Test the Motor Driver.pdf",
     "kb": 242
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 17 - Self-Check Tutorial.pdf",
     "href": "materials/l17/MTE 3123 Lesson 17 - Self-Check Tutorial.pdf",
     "kb": 64
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 17 - Lab Sheet.pdf",
     "href": "materials/l17/MTE 3123 Lesson 17 - Lab Sheet.pdf",
     "kb": 106
    }
   ],
   "videos": [
    {
     "id": "YQzYnt0vEbg",
     "title": "ATmega328P Motor Control: PWM and H-Bridge",
     "meta": "Lesson 17 video · 19 min",
     "desc": "PWM speed, the H-bridge, the L298N driver and the common ground.",
     "t": null
    },
    {
     "id": "pTz7SDiaJG0",
     "title": "Build the Robot",
     "meta": "Lesson 16 video · revision",
     "desc": "The chassis and wiring today's motor test checks.",
     "t": null
    },
    {
     "id": "1RxCUpRhrgc",
     "title": "PWM Explained (Pulse Width Modulation)",
     "meta": "Lesson 13 video · 11 min · revision",
     "desc": "Duty cycle and analogWrite(), the speed control used today.",
     "t": null
    },
    {
     "id": "uWGIcCq5GBs",
     "title": "Drive the Motors: Forward, Turn and Stop",
     "meta": "Lesson 18 video · look ahead",
     "desc": "Trim, straight driving and timed 90° turns.",
     "t": null
    }
   ],
   "animations": [
    "h-bridge"
   ]
  },
  {
   "id": "l18",
   "code": "Lesson 18",
   "title": "Drive Straight and Turn 90",
   "clo": 4,
   "week": 8,
   "outcome": "Drive straight and make timed 90° turns",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 18 - Drive Straight and Turn 90.pdf",
     "href": "materials/l18/MTE 3123 Lesson 18 - Drive Straight and Turn 90.pdf",
     "kb": 195
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 18 - Self-Check Tutorial.pdf",
     "href": "materials/l18/MTE 3123 Lesson 18 - Self-Check Tutorial.pdf",
     "kb": 53
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 18 - Lab Sheet.pdf",
     "href": "materials/l18/MTE 3123 Lesson 18 - Lab Sheet.pdf",
     "kb": 78
    }
   ],
   "videos": [
    {
     "id": "uWGIcCq5GBs",
     "title": "Drive Straight and Turn 90°",
     "meta": "Lesson 18 video · 3 min",
     "desc": "Trim, timed turns, calibration and braking.",
     "t": null
    },
    {
     "id": "YQzYnt0vEbg",
     "title": "Motor Control: PWM and H-Bridge",
     "meta": "Lesson 17 video · 19 min · revision",
     "desc": "The motor() function and the truth table.",
     "t": null
    },
    {
     "id": "pTz7SDiaJG0",
     "title": "Build the Maze Robot",
     "meta": "Lesson 16 video · 4 min · revision",
     "desc": "Why the battery sits low and central.",
     "t": null
    },
    {
     "id": "FYKfNZzFFAc",
     "title": "How PWM Dims an LED",
     "meta": "Tech 101 · revision",
     "desc": "Duty cycle: the idea behind motor speed.",
     "t": null
    }
   ],
   "animations": [
    "differential-drive"
   ]
  },
  {
   "id": "l19",
   "code": "Lesson 19",
   "title": "The Ultrasonic Sensor",
   "clo": 4,
   "week": 9,
   "outcome": "Measure distance to the wall ahead",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 19 - The Ultrasonic Sensor.pdf",
     "href": "materials/l19/MTE 3123 Lesson 19 - The Ultrasonic Sensor.pdf",
     "kb": 222
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 19 - Self-Check Tutorial.pdf",
     "href": "materials/l19/MTE 3123 Lesson 19 - Self-Check Tutorial.pdf",
     "kb": 54
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 19 - Lab Sheet.pdf",
     "href": "materials/l19/MTE 3123 Lesson 19 - Lab Sheet.pdf",
     "kb": 84
    }
   ],
   "videos": [
    {
     "id": "Jg5OYVSWdrY",
     "title": "Arduino with Ultrasonic Sensor Interface",
     "meta": "Lesson 19 video · 10 min",
     "desc": "Trigger, echo, pulseIn() and the sensor's limits.",
     "t": null
    },
    {
     "id": "uWGIcCq5GBs",
     "title": "Drive the Motors: Forward, Turn and Stop",
     "meta": "Lesson 18 video · revision",
     "desc": "The driving the front distance will control.",
     "t": null
    },
    {
     "id": "X6SzKSMQ-Oc",
     "title": "Arduino Serial Print and Baud Rate",
     "meta": "Lesson 9 video · revision",
     "desc": "Printing readings to the Serial Monitor.",
     "t": null
    },
    {
     "id": "pQzBCAOgCyA",
     "title": "Side IR Sensors: Measure the Side Walls",
     "meta": "Lesson 20 video · same week",
     "desc": "The two side sensors read with the front one.",
     "t": null
    }
   ],
   "animations": [
    "ultrasonic-echo"
   ]
  },
  {
   "id": "l20",
   "code": "Lesson 20",
   "title": "The Side IR Sensors",
   "clo": 4,
   "week": 9,
   "outcome": "Measure the distance to both side walls",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 20 - The Side IR Sensors.pdf",
     "href": "materials/l20/MTE 3123 Lesson 20 - The Side IR Sensors.pdf",
     "kb": 221
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 20 - Self-Check Tutorial.pdf",
     "href": "materials/l20/MTE 3123 Lesson 20 - Self-Check Tutorial.pdf",
     "kb": 60
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 20 - Lab Sheet.pdf",
     "href": "materials/l20/MTE 3123 Lesson 20 - Lab Sheet.pdf",
     "kb": 86
    }
   ],
   "videos": [
    {
     "id": "pQzBCAOgCyA",
     "title": "Sharp IR Distance Sensors",
     "meta": "Lesson 20 video · 3 min",
     "desc": "Option B (analog): curve, blind spot, interpolation and smoothing.",
     "t": null
    },
    {
     "id": "Jg5OYVSWdrY",
     "title": "Ultrasonic Sensor Interface",
     "meta": "Lesson 19 video · revision",
     "desc": "The front sensor and median3().",
     "t": null
    },
    {
     "id": "xNxB-5l9WGY",
     "title": "How an ADC Really Works",
     "meta": "Tech 101 · revision",
     "desc": "What analogRead() is really doing.",
     "t": null
    },
    {
     "id": "I2j3ubS84Jk",
     "title": "Arduino LCD I2C Interface",
     "meta": "Lesson 21 video · look ahead",
     "desc": "Show the three distances on the LCD.",
     "t": null
    }
   ],
   "animations": [
    "ir-trip"
   ]
  },
  {
   "id": "l21",
   "code": "Lesson 21",
   "title": "Show It on the LCD",
   "clo": 4,
   "week": 9,
   "outcome": "Show state and distances on the LCD",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 Lesson 21 - Show It on the LCD.pdf",
     "href": "materials/l21/MTE 3123 Lesson 21 - Show It on the LCD.pdf",
     "kb": 206
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 Lesson 21 - Self-Check Tutorial.pdf",
     "href": "materials/l21/MTE 3123 Lesson 21 - Self-Check Tutorial.pdf",
     "kb": 53
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 Lesson 21 - Lab Sheet.pdf",
     "href": "materials/l21/MTE 3123 Lesson 21 - Lab Sheet.pdf",
     "kb": 73
    }
   ],
   "videos": [
    {
     "id": "I2j3ubS84Jk",
     "title": "Arduino LCD I2C Interface",
     "meta": "Lesson 21 video · 9 min",
     "desc": "I2C, the address, init, setCursor and print.",
     "t": null
    },
    {
     "id": "ULUrJyVVoms",
     "title": "How Chips Talk: UART vs SPI vs I2C",
     "meta": "Tech 101 · 8 min · going deeper",
     "desc": "How I2C's two wires and addresses work.",
     "t": null
    },
    {
     "id": "rTc1toZ5YFs",
     "title": "LCD Parallel Interface",
     "meta": "Optional · the 16-wire way",
     "desc": "The same LCD without the I2C backpack.",
     "t": null
    },
    {
     "id": "pQzBCAOgCyA",
     "title": "Side IR Sensors: Measure the Side Walls",
     "meta": "Lesson 20 video · revision",
     "desc": "The side distances to show beside the front one.",
     "t": null
    }
   ],
   "animations": []
  },
  {
   "id": "m1",
   "code": "M1",
   "title": "The MicroMaze Challenge",
   "clo": 5,
   "week": 1,
   "outcome": "Explain the goal, rules and scoring",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 M1 - The MicroMaze Challenge.pdf",
     "href": "materials/m1/MTE 3123 M1 - The MicroMaze Challenge.pdf",
     "kb": 358
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 M1 - Self-Check Tutorial.pdf",
     "href": "materials/m1/MTE 3123 M1 - Self-Check Tutorial.pdf",
     "kb": 93
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 M1 - Lab Sheet.pdf",
     "href": "materials/m1/MTE 3123 M1 - Lab Sheet.pdf",
     "kb": 118
    }
   ],
   "videos": [
    {
     "id": "8OjKrzIFsC8",
     "title": "The MicroMaze Challenge: Project Briefing",
     "meta": "M1 video · 5:15",
     "desc": "The mission, the open-path rule, why there are no dead ends, and the competition.",
     "t": null
    },
    {
     "id": "HasOrc_jWx4",
     "title": "Inside the Chip: the chip in our maze robot",
     "meta": "Lesson 1 video · from 6:25",
     "desc": "Which block of the ATmega328P runs each part of the robot.",
     "t": 385
    },
    {
     "id": "Jg5OYVSWdrY",
     "title": "Arduino with Ultrasonic Sensor Interface",
     "meta": "Look ahead · Lesson 19",
     "desc": "How the front sensor measures the distance to the wall ahead.",
     "t": null
    },
    {
     "id": "YQzYnt0vEbg",
     "title": "ATmega328P Motor Control: PWM and H-Bridge",
     "meta": "Look ahead · Lesson 17",
     "desc": "How the motor driver lets a small pin control a motor's speed and direction.",
     "t": null
    }
   ],
   "animations": []
  },
  {
   "id": "m2",
   "code": "M2",
   "title": "State Machines and millis",
   "clo": 5,
   "week": 10,
   "outcome": "Run sensing and driving without delay()",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 M2 - State Machines and millis.pdf",
     "href": "materials/m2/MTE 3123 M2 - State Machines and millis.pdf",
     "kb": 177
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 M2 - Self-Check Tutorial.pdf",
     "href": "materials/m2/MTE 3123 M2 - Self-Check Tutorial.pdf",
     "kb": 52
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 M2 - Lab Sheet.pdf",
     "href": "materials/m2/MTE 3123 M2 - Lab Sheet.pdf",
     "kb": 68
    }
   ],
   "videos": [
    {
     "id": "iiRwrGpYmOU",
     "title": "State Machines and millis()",
     "meta": "M2 video · 3 min",
     "desc": "delay(), millis(), states and switch.",
     "t": null
    },
    {
     "id": "uWGIcCq5GBs",
     "title": "Drive Straight and Turn 90°",
     "meta": "Lesson 18 video · revision",
     "desc": "TURN_MS, now timed with millis().",
     "t": null
    },
    {
     "id": "I2j3ubS84Jk",
     "title": "Arduino LCD I2C Interface",
     "meta": "Lesson 21 video · revision",
     "desc": "Show the state on the LCD.",
     "t": null
    },
    {
     "id": "8Sznjn_G_a0",
     "title": "Wall Following",
     "meta": "M3 video · look ahead",
     "desc": "Steering inside the DRIVE state.",
     "t": null
    }
   ],
   "animations": [
    "millis-state-machine"
   ]
  },
  {
   "id": "m3",
   "code": "M3",
   "title": "Wall Following",
   "clo": 5,
   "week": 10,
   "outcome": "Stay off the walls: near IR modules nudge the robot back to the middle",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 M3 - Wall Following.pdf",
     "href": "materials/m3/MTE 3123 M3 - Wall Following.pdf",
     "kb": 189
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 M3 - Self-Check Tutorial.pdf",
     "href": "materials/m3/MTE 3123 M3 - Self-Check Tutorial.pdf",
     "kb": 54
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 M3 - Lab Sheet.pdf",
     "href": "materials/m3/MTE 3123 M3 - Lab Sheet.pdf",
     "kb": 78
    }
   ],
   "videos": [
    {
     "id": "8Sznjn_G_a0",
     "title": "Wall Following",
     "meta": "M3 video · 3 min",
     "desc": "Near and far zones, the nudge rule, tuning, and Option B.",
     "t": null
    },
    {
     "id": "pQzBCAOgCyA",
     "title": "Sharp IR Distance Sensors",
     "meta": "Lesson 20 video · Option B",
     "desc": "Where left and right in cm come from.",
     "t": null
    },
    {
     "id": "iiRwrGpYmOU",
     "title": "State Machines and millis()",
     "meta": "M2 video · revision",
     "desc": "The DRIVE state this code lives in.",
     "t": null
    },
    {
     "id": "WyBvfACo8Fo",
     "title": "Solve a Maze",
     "meta": "M4 video · look ahead",
     "desc": "The open-path rule, square by square.",
     "t": null
    }
   ],
   "animations": [
    "wall-follow"
   ]
  },
  {
   "id": "m4",
   "code": "M4",
   "title": "Navigate the Maze",
   "clo": 5,
   "week": 11,
   "outcome": "Pick the open path square by square and stop on the black square",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 M4 - Navigate the Maze.pdf",
     "href": "materials/m4/MTE 3123 M4 - Navigate the Maze.pdf",
     "kb": 213
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 M4 - Self-Check Tutorial.pdf",
     "href": "materials/m4/MTE 3123 M4 - Self-Check Tutorial.pdf",
     "kb": 56
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 M4 - Lab Sheet.pdf",
     "href": "materials/m4/MTE 3123 M4 - Lab Sheet.pdf",
     "kb": 79
    }
   ],
   "videos": [
    {
     "id": "WyBvfACo8Fo",
     "title": "Solve a Maze",
     "meta": "M4 video · 3 min",
     "desc": "The open-path rule, square by square.",
     "t": null
    },
    {
     "id": "8Sznjn_G_a0",
     "title": "Wall Following",
     "meta": "M3 video · revision",
     "desc": "Steering inside DRIVE.",
     "t": null
    },
    {
     "id": "iiRwrGpYmOU",
     "title": "State Machines and millis()",
     "meta": "M2 video · revision",
     "desc": "States, transitions and timers.",
     "t": null
    },
    {
     "id": "8OjKrzIFsC8",
     "title": "The MicroMaze Challenge",
     "meta": "M1 video · revision",
     "desc": "The maze rules: no dead ends.",
     "t": null
    }
   ],
   "animations": [
    "maze-decisions"
   ]
  },
  {
   "id": "m5",
   "code": "M5",
   "title": "Debug Your Robot",
   "clo": 5,
   "week": 15,
   "outcome": "Trace a fault from its symptom",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 M5 - Debug Your Robot.pdf",
     "href": "materials/m5/MTE 3123 M5 - Debug Your Robot.pdf",
     "kb": 184
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 M5 - Self-Check Tutorial.pdf",
     "href": "materials/m5/MTE 3123 M5 - Self-Check Tutorial.pdf",
     "kb": 49
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 M5 - Lab Sheet.pdf",
     "href": "materials/m5/MTE 3123 M5 - Lab Sheet.pdf",
     "kb": 74
    }
   ],
   "videos": [
    {
     "id": "Wor_v8TutXE",
     "title": "Debug Your Robot",
     "meta": "M5 video",
     "desc": "From symptom to cause.",
     "t": null
    },
    {
     "id": "fe5SSRs20O4",
     "title": "Echo Timing with Timer 1",
     "meta": "Lesson 29 video · revision",
     "desc": "The echo driver.",
     "t": null
    },
    {
     "id": "OUYTniMejqA",
     "title": "Motor PWM by Registers",
     "meta": "Lesson 28 video · revision",
     "desc": "The PWM driver.",
     "t": null
    },
    {
     "id": "Sph32NZobNs",
     "title": "Timers in CTC with Interrupts",
     "meta": "Lesson 27 video · revision",
     "desc": "The tick driver.",
     "t": null
    }
   ],
   "animations": [
    "debug-robot"
   ]
  },
  {
   "id": "m6",
   "code": "M6",
   "title": "Race Day Checklist",
   "clo": 5,
   "week": 15,
   "outcome": "Pass inspection",
   "files": [
    {
     "kind": "Slides",
     "name": "MTE 3123 M6 - Race Day Checklist.pdf",
     "href": "materials/m6/MTE 3123 M6 - Race Day Checklist.pdf",
     "kb": 201
    },
    {
     "kind": "Self-check tutorial",
     "name": "MTE 3123 M6 - Self-Check Tutorial.pdf",
     "href": "materials/m6/MTE 3123 M6 - Self-Check Tutorial.pdf",
     "kb": 52
    },
    {
     "kind": "Lab sheet",
     "name": "MTE 3123 M6 - Lab Sheet.pdf",
     "href": "materials/m6/MTE 3123 M6 - Lab Sheet.pdf",
     "kb": 74
    }
   ],
   "videos": [
    {
     "id": "eDO12sMdJec",
     "title": "Race Day Checklist",
     "meta": "M6 video",
     "desc": "Inspection, scoring, start line.",
     "t": null
    },
    {
     "id": "Wor_v8TutXE",
     "title": "Debug Your Robot",
     "meta": "M5 video · revision",
     "desc": "Trace faults between runs.",
     "t": null
    },
    {
     "id": "WyBvfACo8Fo",
     "title": "Navigate the Maze",
     "meta": "M4 video · revision",
     "desc": "The open-path rule.",
     "t": null
    },
    {
     "id": "8OjKrzIFsC8",
     "title": "The MicroMaze Challenge",
     "meta": "M1 video · revision",
     "desc": "The rules and rounds.",
     "t": null
    }
   ],
   "animations": []
  },
  {
   "id": "lab1",
   "code": "Lab 1 sign-off",
   "title": "Sign-off sheet",
   "clo": 5,
   "week": 4,
   "outcome": "The checklist your instructor signs when your robot passes this stage.",
   "files": [
    {
     "kind": "Sign-off sheet",
     "name": "MTE 3123 Lab 1 - Sign-off Sheet.pdf",
     "href": "materials/lab1/MTE 3123 Lab 1 - Sign-off Sheet.pdf",
     "kb": 88
    }
   ],
   "videos": [],
   "animations": []
  },
  {
   "id": "lab2",
   "code": "Lab 2 sign-off",
   "title": "Sign-off sheet",
   "clo": 5,
   "week": 8,
   "outcome": "The checklist your instructor signs when your robot passes this stage.",
   "files": [
    {
     "kind": "Sign-off sheet",
     "name": "MTE 3123 Lab 2 - Sign-off Sheet.pdf",
     "href": "materials/lab2/MTE 3123 Lab 2 - Sign-off Sheet.pdf",
     "kb": 96
    }
   ],
   "videos": [],
   "animations": []
  },
  {
   "id": "lab3",
   "code": "Lab 3 sign-off",
   "title": "Sign-off sheet",
   "clo": 5,
   "week": 11,
   "outcome": "The checklist your instructor signs when your robot passes this stage.",
   "files": [
    {
     "kind": "Sign-off sheet",
     "name": "MTE 3123 Lab 3 - Sign-off Sheet.pdf",
     "href": "materials/lab3/MTE 3123 Lab 3 - Sign-off Sheet.pdf",
     "kb": 85
    }
   ],
   "videos": [],
   "animations": []
  },
  {
   "id": "lab4",
   "code": "Lab 4 sign-off",
   "title": "Sign-off sheet",
   "clo": 5,
   "week": 13,
   "outcome": "The checklist your instructor signs when your robot passes this stage.",
   "files": [
    {
     "kind": "Sign-off sheet",
     "name": "MTE 3123 Lab 4 - Sign-off Sheet.pdf",
     "href": "materials/lab4/MTE 3123 Lab 4 - Sign-off Sheet.pdf",
     "kb": 65
    }
   ],
   "videos": [],
   "animations": []
  },
  {
   "id": "lab5",
   "code": "Lab 5 sign-off",
   "title": "Sign-off sheet",
   "clo": 5,
   "week": 15,
   "outcome": "The checklist your instructor signs when your robot passes this stage.",
   "files": [
    {
     "kind": "Sign-off sheet",
     "name": "MTE 3123 Lab 5 - Sign-off Sheet.pdf",
     "href": "materials/lab5/MTE 3123 Lab 5 - Sign-off Sheet.pdf",
     "kb": 73
    }
   ],
   "videos": [],
   "animations": []
  }
 ]
};
