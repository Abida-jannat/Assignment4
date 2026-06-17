let interviewList = [];
let rejectedList = [];
let currentStatus = 'all';

let total = document.getElementById('total');
let interviewCount = document.getElementById('interviewCount');
let rejectedCount = document.getElementById('rejectedCount');

const allfilterbtn = document.getElementById('all-filter-btn');
const interviewfilterbtn = document.getElementById('interview-filter-btn');
const rejectedfilterbtn = document.getElementById('rejected-filter-btn');

const allCardSection = document.getElementById('allCards');
const mainContainer = document.querySelector('main');
const filteredSection = document.getElementById('filtered-section');

// Added variables to target the layout tracking items
const visibleCountText = document.getElementById('visibleCountText');
const emptyState = document.getElementById('empty-state');

function calculateCount() {
    total.innerText = allCardSection.children.length;
    interviewCount.innerText = interviewList.length;
    rejectedCount.innerText = rejectedList.length;

    let activeCount = 0;
    
    if (currentStatus === 'all-filter-btn' || currentStatus === 'all') {
        activeCount = allCardSection.children.length;
        if (activeCount === 0) { 
            allCardSection.classList.add('hidden'); 
            if (emptyState) emptyState.classList.remove('hidden'); 
        } else { 
            allCardSection.classList.remove('hidden'); 
            if (emptyState) emptyState.classList.add('hidden'); 
        }
    } else if (currentStatus === 'interview-filter-btn') {
        activeCount = interviewList.length; 
        if (activeCount === 0) { 
            filteredSection.classList.add('hidden'); 
            if (emptyState) emptyState.classList.remove('hidden'); 
        } else { 
            filteredSection.classList.remove('hidden'); 
            if (emptyState) emptyState.classList.add('hidden'); 
        }
    } else if (currentStatus === 'rejected-filter-btn') {
        activeCount = rejectedList.length; 
        if (activeCount === 0) { 
            filteredSection.classList.add('hidden'); 
            if (emptyState) emptyState.classList.remove('hidden'); 
        } else { 
            filteredSection.classList.remove('hidden'); 
            if (emptyState) emptyState.classList.add('hidden'); 
        }
    }
    
    if (visibleCountText) {
        visibleCountText.innerText = `${activeCount} jobs`;
    }
    
}

calculateCount();

function toggleStyle(id) {
    allfilterbtn.classList.remove('bg-blue-400', 'text-white');
    interviewfilterbtn.classList.remove('bg-blue-400', 'text-white');
    rejectedfilterbtn.classList.remove('bg-blue-400', 'text-white');

    allfilterbtn.classList.add('bg-gray-50', 'text-gray-400');
    interviewfilterbtn.classList.add('bg-gray-50', 'text-gray-400');
    rejectedfilterbtn.classList.add('bg-gray-50', 'text-gray-400');

    const selected = document.getElementById(id);
    selected.classList.remove('bg-gray-50', 'text-white');
    selected.classList.add('bg-blue-400', 'text-white');

    currentStatus = id;

    if (emptyState) emptyState.classList.add('hidden');

    if (id == 'interview-filter-btn') {
        allCardSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderInterview();
    } else if (id == 'all-filter-btn') {
        allCardSection.classList.remove('hidden');
        filteredSection.classList.add('hidden');
    } else if (id == 'rejected-filter-btn') {
        allCardSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderRejected();
    }

    calculateCount();
}

mainContainer.addEventListener('click', function (event) {
    const cardNode = event.target.closest('.card');
    if (!cardNode) return;

    if (event.target.classList.contains('interview-btn')) {
        const companyName = cardNode.querySelector('div > div > p:nth-child(1)').innerText;
        const jobTitle = cardNode.querySelector('div > div > p:nth-child(2)').innerText;
        const info = cardNode.querySelector('ul').innerHTML; 
        const notes = cardNode.querySelector('.notes').innerText;
       
        cardNode.querySelector('.status, button:not(.interview-btn):not(.rejected-btn):not(.delete-btn)').innerText = 'Interview';

        const cardInfo = {
            companyName,
            jobTitle,
            info,
            status: 'Interview',
            notes
        };

        // If shifting to interview, clean it from rejected list first
        rejectedList = rejectedList.filter(item => item.companyName !== companyName);

        const mobileExist = interviewList.find(item => item.companyName == cardInfo.companyName);
        if (!mobileExist) {
            interviewList.push(cardInfo);
        }
        
        if (currentStatus == 'rejected-filter-btn') {
            renderRejected();
        } else if (currentStatus == 'interview-filter-btn') {
            renderInterview();
        }
        
        calculateCount();

    } else if (event.target.classList.contains('rejected-btn')) {
        const companyName = cardNode.querySelector('div > div > p:nth-child(1)').innerText;
        const jobTitle = cardNode.querySelector('div > div > p:nth-child(2)').innerText;
        const info = cardNode.querySelector('ul').innerHTML; 
        const notes = cardNode.querySelector('.notes').innerText;
       
        cardNode.querySelector('.status, button:not(.interview-btn):not(.rejected-btn):not(.delete-btn)').innerText = 'Rejected';

        const cardInfo = {
            companyName,
            jobTitle,
            info,
            status: 'Rejected',
            notes
        };

        // If shifting to rejected, clean it from interview list first
        interviewList = interviewList.filter(item => item.companyName !== companyName);

        const mobileExist = rejectedList.find(item => item.companyName == cardInfo.companyName);
        if (!mobileExist) {
            rejectedList.push(cardInfo);
        }

        if (currentStatus == "interview-filter-btn") {
            renderInterview();
        } else if (currentStatus == 'rejected-filter-btn') {
            renderRejected();
        }

        calculateCount();
    }
});
 
function renderInterview() {
    filteredSection.innerHTML = '';
    for (let interview of interviewList) {
        let div = document.createElement('div');
        div.className = 'card flex justify-between p-6 shadow-sm rounded-2xl';
        div.innerHTML = `
          <div class="space-y-5">
            <div>
              <p class="text-1xl font-semibold text-blue-950">${interview.companyName}</p>
              <p class="font-normal text-gray-400">${interview.jobTitle}</p>
            </div>
            <div>
              <ul class="info flex gap-2 text-gray-400">
                ${interview.info}
              </ul>
            </div>
            <button class="status bg-gray-200 px-2 py-1 font-normal text-sm text-blue-900">${interview.status}</button>
            <p class="notes text-gray-400">${interview.notes}</p>  
            <div class="flex gap-3">
              <button class="interview-btn text-green-400 border px-2 py-1 rounded-sm">Interview</button>
              <button class="rejected-btn text-red-500 border px-2 py-1 rounded-sm">Rejected</button>
            </div>
          </div>
          <div>
            <button class="delete-btn">Delete</button>
          </div>
        `;
        filteredSection.appendChild(div);
    }
}

function renderRejected() {
    filteredSection.innerHTML = '';
    for (let rejected of rejectedList) {
        let div = document.createElement('div');
        div.className = 'card flex justify-between p-6 shadow-sm rounded-2xl';
        div.innerHTML = `
          <div class="space-y-5">
            <div>
              <p class="text-1xl font-semibold text-blue-950">${rejected.companyName}</p>
              <p class="font-normal text-gray-400">${rejected.jobTitle}</p>
            </div>
            <div>
              <ul class="info flex gap-2 text-gray-400">
                ${rejected.info}
              </ul>
            </div>
            <button class="status bg-gray-200 px-2 py-1 font-normal text-sm text-blue-900">${rejected.status}</button>
            <p class="notes text-gray-400">${rejected.notes}</p>  
            <div class="flex gap-3">
              <button class="interview-btn text-green-400 border px-2 py-1 rounded-sm">Interview</button>
              <button class="rejected-btn text-red-500 border px-2 py-1 rounded-sm">Rejected</button>
            </div>
          </div>
          <div>
            <button class="delete-btn">Delete</button>
          </div>
        `;
        filteredSection.appendChild(div);
    }
}