# TTD Darshan Autofill Chrome Extension

A browser extension built with React and TypeScript to automate filling pilgrim details for TTD Darshan bookings. This tool allows users to save their information locally and inject it into the booking form with a single click, streamlining the process. It also includes features to manage multiple pilgrim entries and attempt to bypass website queues.

## ✨ Features

- **Dynamic Form Creation**: Add or remove multiple pilgrim entries as needed.
- **Data Persistence**: Save pilgrim and contact details securely in your browser's local storage.
- **Load Saved Data**: Instantly fetch and populate the form with previously saved data using the "Fetch From History" button.
- **Real-time Validation**: Built-in validation using Zod ensures all fields are correctly filled before saving, with clear error messages.
- **One-Click Autofill**: The "Execute Autofill" button sends the saved data to the active booking page to fill out the form automatically.
- **Queue Bypass**: A "Skip queue" feature attempts to inject a script to bypass virtual waiting rooms on the booking site.
- **Clean & Responsive UI**: A modern interface built with Tailwind CSS for a seamless user experience.
- **Action Feedback**: Toast notifications provide instant feedback for actions like saving, clearing data, or errors.

## 🚀 Installation & Setup

Since this is an unpacked extension, you need to load it manually in developer mode.

### Prerequisites

- [Node.js](https://nodejs.org/) (which includes npm)
- Google Chrome

### Steps

1.  **Clone the repository:**

    ```bash
    git clone <YOUR_REPOSITORY_URL>
    cd <repository-folder>
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Build the extension:**

    ```bash
    npm run build
    ```

    This command will create a `build` or `dist` folder containing the static files for the extension.

4.  **Load the extension in Chrome:**

    - Open Google Chrome and navigate to `chrome://extensions`.
    - Enable **Developer mode** using the toggle in the top-right corner.
    - Click the **"Load unpacked"** button.
    - Select the `build` (or `dist`) folder that was generated in the previous step.

5.  **Pin the Extension**: For easy access, click the puzzle icon in the Chrome toolbar and pin the "TTD Darshan Autofill" extension.

## 📝 How to Use

1.  **Open the Extension**: Click the extension's icon in your Chrome toolbar.
2.  **Enter Pilgrim Details**:
    - Fill in the form for the first pilgrim.
    - Click **"Add New"** to add more pilgrims.
    - Complete the "Other Details" section (Email, Address, etc.).
3.  **Save Your Data**:
    - The **"Save Form"** button will be enabled once all fields are valid.
    - Click it to save the data. A success notification will appear.
4.  **Autofill the Booking Form**:
    - Navigate to the TTD online booking page.
    - Open the extension.
    - Click **"Execute Autofill"**. The pilgrim details will be automatically populated into the website's form fields.
5.  **Bypass Queue**:
    - On a waiting/queue page, open the extension and click **"Skip queue"**.

## 🛠️ Technologies Used

- **Framework**: [React](https://reactjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Form Management**: [React Hook Form](https://react-hook-form.com/)
- **Schema Validation**: [Zod](https://zod.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Platform**: [Chrome Extension Manifest V3](https://developer.chrome.com/docs/extensions/mv3/)

## Legal Disclaimer

**For Educational and Non-Commercial Use Only**

This project, the TTD Darshan Autofill Chrome Extension, is created and maintained strictly for educational and demonstration purposes. It is intended to showcase programming skills and explore browser automation techniques. This software is not intended for commercial use.

**No Affiliation with TTD**

This project is an independent creation and is not affiliated with, authorized, endorsed by, or in any way officially connected with the Tirumala Tirupati Devasthanams (TTD) or any of its subsidiaries or affiliates. All TTD and Tirumala Tirupati Devasthanams related names, marks, emblems, and images are registered trademarks of their respective owners.

**Source of Code and Functionality**

The queue bypass functionality included in this tool was developed by analyzing the publicly available source map files from the official TTD website. This was undertaken purely for research and educational purposes to understand the client-side logic of the booking portal. The intent is not to maliciously exploit the system but to learn from its implementation.

**No Warranty and Limitation of Liability**

This software is provided "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NONINFRINGEMENT.

IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF, OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

**User Responsibility and Assumption of Risk**

Users of this software assume full responsibility and risk for its use. The developers are not responsible for any consequences that may arise, including but not limited to:

- Failed bookings or transactions.
- Suspension or termination of your TTD account.
- Any violation of the TTD website's terms of service.
- Financial or data loss.

You are strongly advised to use this tool at your own discretion and risk. By using this software, you agree that you understand and accept these terms.

### Bypass queue
![bypass-queue-gif](https://github.com/user-attachments/assets/5de6d0b5-29c3-4d10-b293-c178c8e2bdc5)

### Autofill form
![autofill-gif](https://github.com/user-attachments/assets/425c222c-bdb9-4f71-9b67-2149886da21f)


