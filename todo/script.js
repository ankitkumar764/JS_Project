/**
 * ===============================================================
 * NORMAL TO-DO LIST LOGIC - STEP BY STEP (Hindi)
 * ===============================================================
 * Khel/App ko banane ka pura tarika (Logic):
 * 
 * Step 1: Elements Select Karna. Input box, Add button aur `ul` (list) ko 
 *         document.getElementById se memory me pakdo taki unke sath baat ki ja ske.
 * Step 2: "Add Task" par Click Event Set Karna. Jab bhi koi Add dabaye, 
 *         toh turant ek custom function chale, jo task ko list mein jodega.
 * Step 3: Naya List Item (<li>) element Banana. JavaScript se document.createElement use 
 *         karke naya `li` tag banao aur input se liya gaya user ka text usme dalo.
 * Step 4: Complete/Done Logic: Har nayi List Item k text(kam) pe ek click event lagana, 
 *         taaki click karte hi us par CSS strike-through lag jaye (is se pta lgeygae kaamm Pura ho chuka h).
 * Step 5: Delete Logic: Har naye `li` k saath right side me ek chota sa 'Delete' button banana. Uspar 
 *         jab koi click kre, tab uske parent `li` ko screen (DOM) se bilkul hamesha ke liye Remove kar dena.
 * Step 6: Empty Input Check: Agar user bina lkuch likhe galti se Add dabade, 
 *         toh JavaScript ka Alert Message bhej dena ki "Pehle kuch likho!".
 * Step 7: Clear Input Box: Item success se list me add hone ke baad, typing input box ko wapas 
 *         khaali kar dena (`input.value = ""`) taaki agla fresh naya task araam see type kiya ja sake.
 * ===============================================================
 */

// 1. Zaroori HTML tags ko Id ke sahare select kar liya gaya aur variables mein pakad liya
// Ye vo dibba(Input box) hai jaha User naya kaam Keyboard se type karega
const taskInput = document.getElementById('task-input'); 

// Yeh humara neela wala "Add Task" button hai
const addBtn = document.getElementById('add-btn'); 

// Khali list (ul tag jiska div 'task-list' hai) jisme aage chalkar humaare saare tasks ek ek kake jama (append) honge
const taskList = document.getElementById('task-list'); 


// 2. Add button par event sunne k lie (Listen) ek kaam lagaya he 
// "Jab koi Click karega Add button pr - Toh Javascript 'addTask' naam ke Functionality logic ko jaga dega or chla denge"
addBtn.addEventListener('click', addTask);


// 3. Optional Features: User agar inputBox me 'Enter' dabata hai toh bhi add kaam hona chahiye (Bina mouse pakde click kare)
taskInput.addEventListener('keypress', function(event) {
    // Agar keyboard par press ki hui exact switch/key ka nam "Enter" hai tha us waqt...
    if (event.key === 'Enter') {
        addTask(); // Toh turant naya task wala logic mukhya (main) function chla do 
    }
});


// 4. Sabse aslid MUKHYA function (Jo memory me 1 naya Task banakr UI pr lagayga!)
function addTask() {

    // Input box me jo bhi currently text type ki gai hai ("usko usski .value bola jats he"), usse nikalenge
    // Sath me .trim() bbi lagia hai-> Trim lagany s Fokat ka spacing left right se delete hojta hi apne ap 
    const taskText = taskInput.value.trim(); 
    
    // Safety Conditionn - Check kia h.. Agar box ek-dum khali choddkr kissine input dabyaa..
    if (taskText === "") {
        // Toh simple Default browser Error Popup Message dikhaao...
        alert("Pehle input box mein koi kaam toh likhein!"); 
        return; // 'Return' krte ih funcution Execute yahin usii wqauyt ruk jayaega., aage ka creation ka code nahi chlegg..
    }
    
    // Document k under Js dwara ek naya <li> element khada kiya gya h code dwara (Abhi ye asmaan me uudd rahaa screen pe nhi chipka)
    const li = document.createElement('li'); 
    
    // Ek naya <span> element banawa rha is me takki task wlaa ka text alag sa isme rakha jaye jise js controll kardke cut saky
    const spanText = document.createElement('span'); 
    spanText.classList.add('task-text'); // Ispe class laga di 'task-text' (taki Css vli line style lagg jaye)
    spanText.textContent = taskText; // Span ke andar wo specific kaam jo user ne inputBox me tyoe kiya tha usse exact bhrrdiaa.
    
    // (A) - COMPLETE FEATURE -> Jab koi iss task k text pr CLICK kare... 
    spanText.addEventListener('click', function() {
        // 'Toggle' feature bohot pyara hai: Iska matlan class "completed" lagado orr vohi dubara lagiii hui mili tho hata do (ON OFF jaise work karegyyi).
        li.classList.toggle('completed'); 
    });
    
    // B - DELETE FEATURE ->  Naya "Delete" naam ka chota button banwana padega na har naye task k stath konesh me.
    const deleteBtn = document.createElement('button'); 
    deleteBtn.textContent = "Delete"; // Usske upar likhai 'Delete' kardi buttonn peo.
    deleteBtn.classList.add('delete-btn'); // CSS style lagne ko class 'delete-btn' laaldi
    
    // JAB Iss specific wale Delete k button pr MOUSE CLICK ho...
    deleteBtn.addEventListener('click', function() {
        // Toh HTML Screen se hi iss puri 'li' patti(container sahit kaamm and butunon dono he isme) ko Screen(Memory) se Remove / Delete maar diya jaye hamesha!
        li.remove(); 
    });
    
    // C - JodhnA (Append)  
    // Ab ye banaye gaye saare tukdey / pieces (pehle text, fir delete button) ko is ek list wali pati <li> me Chipkaa diya gya (Append kr diya)
    li.appendChild(spanText); 
    li.appendChild(deleteBtn); 
    
    // D - Screen pr Chpakna 
    // Aakhir me, is Puri 100% tyarr hue li (Item) ko abhi jaark humare HTML document ke Asli Page ke andar k `ul` yani ki 'taskList' container ke anadr chipkna/jodna hai.
    taskList.appendChild(li); 
    
    // Success !! Task humari UI me add ho chuks  hh.. Toh jo text Type Input Box m rh gay h usse phirse manually  Blank ("") kardiya user ke lite takkkI naya word clear hone pr hi likhe bndaa aglea..
    taskInput.value = ""; 
    
    // Sab hone k bad bhi Phirse Blink karte hue Cursor (likhe) ko tyoeing krnne ke lie automatic wapas Box me Focus kar diyaa! 
    taskInput.focus();
}
